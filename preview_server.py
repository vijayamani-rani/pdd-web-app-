from __future__ import annotations

import base64
import os
import re
import subprocess
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent
PORT = int(os.environ.get("SIGNSPEAK_PREVIEW_PORT", "4173"))
WORKER_SOURCE = (ROOT / "worker.js").read_text(encoding="utf-8")
PWA_SOURCE = (ROOT / "backend" / "pwa.js").read_text(encoding="utf-8")
MATCH = re.search(
    r"const page = String\.raw`(.*)`;\s*\n\s*const route",
    WORKER_SOURCE,
    flags=re.DOTALL,
)

if MATCH is None:
    raise RuntimeError("Could not extract the page template from worker.js")


def extract_pwa_source(name: str) -> bytes:
    match = re.search(
        rf"export const {name} = String\.raw`(.*?)`;",
        PWA_SOURCE,
        flags=re.DOTALL,
    )
    if match is None:
        raise RuntimeError(f"Could not extract {name} from backend/pwa.js")
    return match.group(1).encode("utf-8")


MANIFEST = extract_pwa_source("PWA_MANIFEST_SOURCE")
SERVICE_WORKER = extract_pwa_source("SERVICE_WORKER_SOURCE")
APP_ICON = extract_pwa_source("APP_ICON_SOURCE")

image_bytes = (ROOT / "app" / "assets" / "storm-dashboard.webp").read_bytes()
image_url = "data:image/webp;base64," + base64.b64encode(image_bytes).decode("ascii")
logo_bytes = (ROOT / "app" / "assets" / "signspeak-logo-final.png").read_bytes()
logo_url = "data:image/png;base64," + base64.b64encode(logo_bytes).decode("ascii")
login_bytes = (ROOT / "app" / "assets" / "bridge-login-clear.webp").read_bytes()
login_url = "data:image/webp;base64," + base64.b64encode(login_bytes).decode("ascii")
sign_library = subprocess.check_output(
    [
        "node",
        "--input-type=module",
        "--eval",
        "import { createIslSignLibrary } from './app/data/isl-signs.mjs'; console.log(JSON.stringify(createIslSignLibrary()));",
    ],
    cwd=ROOT,
    text=True,
    encoding="utf-8",
).strip()
PAGE = (
    MATCH.group(1)
    .replace("__STORM_DATA_URL__", image_url)
    .replace("__LOGO_DATA_URL__", logo_url)
    .replace("__LOGIN_DATA_URL__", login_url)
    .replace("__SIGN_LIBRARY_DATA__", sign_library)
    .encode("utf-8")
)


class PreviewHandler(BaseHTTPRequestHandler):
    def do_GET(self) -> None:
        path = self.path.split("?", 1)[0]
        pwa_assets = {
            "/manifest.webmanifest": ("application/manifest+json", MANIFEST),
            "/service-worker.js": ("text/javascript", SERVICE_WORKER),
            "/app-icon.svg": ("image/svg+xml", APP_ICON),
            "/app-icon-192.png": (
                "image/png",
                (ROOT / "app" / "assets" / "app-icon-192.png").read_bytes(),
            ),
            "/app-icon-512.png": (
                "image/png",
                (ROOT / "app" / "assets" / "app-icon-512.png").read_bytes(),
            ),
        }
        if path in pwa_assets:
            content_type, content = pwa_assets[path]
            self.send_response(200)
            self.send_header("Content-Type", f"{content_type}; charset=utf-8")
            self.send_header("Content-Length", str(len(content)))
            self.send_header("Cache-Control", "no-cache")
            self.end_headers()
            self.wfile.write(content)
            return
        if path == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        if path not in {"/", "/index.html", "/home", "/library", "/saved", "/sign-ai", "/history", "/profile"}:
            self.send_error(404)
            return

        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(PAGE)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(PAGE)

    def log_message(self, message: str, *args: object) -> None:
        print(message % args, flush=True)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), PreviewHandler)
    print(f"SignSpeak preview running at http://127.0.0.1:{PORT}", flush=True)
    server.serve_forever()
