const page = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#121b20">
  <title>Northstar — Welcome back</title>
  <style>
    @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Manrope:wght@500;600&display=swap");

    :root {
      --white: #f6f8f7;
      --muted: rgba(232, 238, 237, .62);
      --quiet: rgba(232, 238, 237, .42);
      --line: rgba(255, 255, 255, .22);
      --accent: #dcebe8;
      --ink: #172125;
    }

    * { box-sizing: border-box; }
    html, body { margin: 0; min-width: 320px; min-height: 100%; }
    body { color: var(--white); background: #121b20; font-family: "DM Sans", sans-serif; }
    button, input { font: inherit; }
    button, a { -webkit-tap-highlight-color: transparent; }

    .page {
      position: relative;
      min-height: 100svh;
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(440px, .95fr);
      overflow: hidden;
      background-image:
        linear-gradient(90deg, rgba(10, 18, 22, .16), rgba(8, 15, 19, .22) 40%, rgba(8, 15, 19, .5)),
        url("__BRIDGE_DATA_URL__");
      background-position: center;
      background-size: cover;
    }

    .page::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        linear-gradient(180deg, rgba(8, 14, 17, .12), rgba(5, 10, 13, .42)),
        radial-gradient(circle at 34% 41%, transparent 0 20%, rgba(2, 8, 11, .13) 68%);
    }

    .intro {
      position: relative;
      z-index: 1;
      align-self: end;
      max-width: 510px;
      margin: 0 6vw 8vh;
    }

    .brand {
      position: absolute;
      top: 34px;
      left: 6vw;
      display: flex;
      align-items: center;
      gap: 10px;
      color: rgba(255,255,255,.86);
      font: 600 12px "Manrope", sans-serif;
      letter-spacing: .18em;
      text-transform: uppercase;
    }

    .brand-mark {
      width: 26px;
      height: 26px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255,255,255,.36);
      border-radius: 50%;
    }

    .brand-mark svg { width: 13px; fill: none; stroke: currentColor; stroke-width: 1.6; }

    .kicker {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 17px;
      color: rgba(241,246,245,.55);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: .18em;
      text-transform: uppercase;
    }

    .kicker::before { content: ""; width: 30px; height: 1px; background: currentColor; }

    .intro h1 {
      max-width: 440px;
      margin: 0;
      font: 500 clamp(36px, 4.15vw, 62px)/1.03 "Manrope", sans-serif;
      letter-spacing: -.05em;
      text-wrap: balance;
    }

    .intro > p:last-child {
      max-width: 410px;
      margin: 21px 0 0;
      color: rgba(238,243,242,.7);
      font-size: 14px;
      line-height: 1.7;
    }

    .panel {
      position: relative;
      z-index: 1;
      min-height: 100svh;
      display: grid;
      place-items: center;
      padding: 48px clamp(36px, 6vw, 94px);
      border-left: 1px solid rgba(255,255,255,.08);
      background: linear-gradient(125deg, rgba(15, 25, 29, .58), rgba(14, 23, 27, .78));
      box-shadow: -24px 0 90px rgba(2, 8, 10, .18);
      backdrop-filter: blur(13px) saturate(90%);
      -webkit-backdrop-filter: blur(13px) saturate(90%);
    }

    .auth { width: min(100%, 450px); }
    .auth-head { margin-bottom: 38px; }

    .auth h2 {
      margin: 0;
      font: 500 clamp(33px, 3vw, 46px)/1.12 "Manrope", sans-serif;
      letter-spacing: -.04em;
    }

    .auth-head p {
      margin: 12px 0 0;
      color: var(--muted);
      font-size: 13px;
      line-height: 1.6;
    }

    .field {
      position: relative;
      display: block;
      margin-bottom: 28px;
    }

    .field > span {
      display: block;
      margin-bottom: 11px;
      color: var(--muted);
      font-size: 12px;
    }

    .field svg {
      position: absolute;
      right: 2px;
      bottom: 14px;
      width: 18px;
      height: 18px;
      fill: none;
      stroke: rgba(238,243,242,.58);
      stroke-width: 1.5;
      pointer-events: none;
    }

    .field input {
      width: 100%;
      height: 42px;
      padding: 0 35px 9px 0;
      border: 0;
      border-bottom: 1px solid var(--line);
      border-radius: 0;
      outline: none;
      color: var(--white);
      background: transparent;
      font-size: 14px;
      transition: border-color .2s;
    }

    .field input::placeholder { color: rgba(237,242,241,.24); }
    .field input:focus { border-color: rgba(232,244,241,.8); }

    .password-toggle {
      position: absolute;
      right: -7px;
      bottom: 5px;
      width: 33px;
      height: 33px;
      padding: 0;
      border: 0;
      color: rgba(238,243,242,.6);
      background: transparent;
      cursor: pointer;
    }

    .password-toggle svg { position: static; width: 18px; transform: none; pointer-events: auto; }

    .meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin: -5px 0 29px;
    }

    .remember {
      display: flex;
      align-items: center;
      gap: 9px;
      color: var(--muted);
      font-size: 11px;
      cursor: pointer;
    }

    .remember input { position: absolute; opacity: 0; }
    .check {
      width: 15px;
      height: 15px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255,255,255,.42);
      color: var(--ink);
      font-size: 10px;
    }

    .remember input:checked + .check { background: var(--accent); border-color: var(--accent); }
    .remember input:not(:checked) + .check { color: transparent; }

    .link {
      padding: 2px 0;
      border: 0;
      color: rgba(238,243,242,.7);
      background: transparent;
      font-size: 11px;
      text-decoration: underline;
      text-underline-offset: 4px;
      cursor: pointer;
    }

    .notice {
      min-height: 18px;
      margin: -15px 0 12px;
      color: #f4beb8;
      font-size: 11px;
    }

    .actions { display: flex; align-items: center; gap: 31px; }

    .submit {
      min-width: 145px;
      height: 44px;
      padding: 0 19px;
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      gap: 26px;
      border: 1px solid rgba(255,255,255,.4);
      border-radius: 99px;
      color: var(--ink);
      background: var(--accent);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: transform .2s, background .2s;
    }

    .submit:hover { transform: translateY(-2px); background: #f4faf8; }
    .submit svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.7; }
    .swap { color: var(--muted); }
    .swap:hover { color: white; }

    .success {
      display: none;
      text-align: center;
      animation: rise .45s ease both;
    }

    .success.visible { display: block; }
    .success-icon {
      width: 64px;
      height: 64px;
      display: grid;
      place-items: center;
      margin: 0 auto 24px;
      border: 1px solid rgba(255,255,255,.32);
      border-radius: 50%;
      background: rgba(220,235,232,.1);
    }

    .success-icon svg { width: 27px; fill: none; stroke: var(--accent); stroke-width: 1.7; }
    .success h2 { margin: 0 0 12px; }
    .success p { margin: 0 0 28px; color: var(--muted); font-size: 13px; line-height: 1.6; }

    .hidden { display: none !important; }
    @keyframes rise { from { opacity: 0; transform: translateY(10px); } }

    @media (max-width: 820px) {
      .page {
        grid-template-columns: 1fr;
        align-items: end;
        background-position: 38% center;
      }
      .brand { left: 24px; top: 24px; }
      .intro { align-self: start; margin: 96px 24px 42px; }
      .intro h1 { max-width: 390px; font-size: clamp(36px, 9vw, 52px); }
      .intro > p:last-child { max-width: 360px; }
      .panel {
        min-height: auto;
        padding: 45px 24px 48px;
        border-top: 1px solid rgba(255,255,255,.12);
        border-left: 0;
        background: rgba(10,19,23,.77);
      }
    }

    @media (max-width: 480px) {
      .intro { margin-bottom: 34px; }
      .kicker { margin-bottom: 12px; }
      .intro > p:last-child { margin-top: 14px; font-size: 13px; }
      .panel { padding-top: 38px; }
      .auth-head { margin-bottom: 30px; }
      .field { margin-bottom: 23px; }
      .actions { justify-content: space-between; gap: 15px; }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation: none !important; transition: none !important; }
    }
  </style>
</head>
<body>
  <main class="page">
    <div class="brand">
      <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 17 12 4l7 13M8 12h8"/></svg></span>
      Northstar
    </div>

    <section class="intro" aria-labelledby="hero-title">
      <p class="kicker">Your next chapter</p>
      <h1 id="hero-title">A clearer way forward.</h1>
      <p>Access every tool you need in one focused space. Pick up where you left off and keep moving with confidence.</p>
    </section>

    <section class="panel">
      <div id="auth" class="auth">
        <header class="auth-head">
          <h2 id="formTitle">Welcome back</h2>
          <p id="formCopy">Sign in to continue to your account.</p>
        </header>

        <form id="form" novalidate>
          <label id="nameField" class="field hidden">
            <span>Full name</span>
            <input id="name" autocomplete="name" placeholder="Alex Morgan">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/></svg>
          </label>

          <label class="field">
            <span>Email address</span>
            <input id="email" type="email" autocomplete="email" placeholder="alex@example.com">
            <svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 5.5L19.5 7"/></svg>
          </label>

          <label class="field">
            <span>Password</span>
            <input id="password" type="password" autocomplete="current-password" placeholder="At least 6 characters">
            <button id="passwordToggle" class="password-toggle" type="button" aria-label="Show password">
              <svg viewBox="0 0 24 24"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></svg>
            </button>
          </label>

          <div class="meta">
            <label class="remember"><input id="remember" type="checkbox"><span class="check">✓</span>Remember me</label>
            <button id="forgot" class="link" type="button">Forgot password?</button>
          </div>

          <p id="notice" class="notice" role="alert"></p>

          <div class="actions">
            <button id="submit" class="submit" type="submit">
              <span>Sign in</span>
              <svg viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5"/></svg>
            </button>
            <button id="swap" class="link swap" type="button">Create account</button>
          </div>
        </form>
      </div>

      <div id="success" class="success">
        <div class="success-icon"><svg viewBox="0 0 24 24"><path d="m5 12 4.2 4L19 7"/></svg></div>
        <h2 id="successTitle">Welcome back.</h2>
        <p id="successCopy">You’re signed in and ready to continue.</p>
        <button id="back" class="submit" type="button"><span>Back to login</span></button>
      </div>
    </section>
  </main>

  <script>
    (() => {
      const $ = (id) => document.getElementById(id);
      let mode = "login";
      const auth = $("auth");
      const success = $("success");
      const form = $("form");
      const email = $("email");
      const password = $("password");
      const name = $("name");
      const notice = $("notice");
      const rememberedEmail = localStorage.getItem("northstar-email");

      if (rememberedEmail) {
        email.value = rememberedEmail;
        $("remember").checked = true;
      }

      $("passwordToggle").onclick = () => {
        const reveal = password.type === "password";
        password.type = reveal ? "text" : "password";
        $("passwordToggle").setAttribute("aria-label", reveal ? "Hide password" : "Show password");
      };

      function setMode(next) {
        mode = next;
        notice.textContent = "";
        const signup = next === "signup";
        $("nameField").classList.toggle("hidden", !signup);
        $("formTitle").textContent = signup ? "Create your account" : "Welcome back";
        $("formCopy").textContent = signup ? "Start your journey with a few simple details." : "Sign in to continue to your account.";
        $("submit").querySelector("span").textContent = signup ? "Sign up" : "Sign in";
        $("swap").textContent = signup ? "Have an account?" : "Create account";
        $("forgot").classList.toggle("hidden", signup);
        password.autocomplete = signup ? "new-password" : "current-password";
      }

      $("swap").onclick = () => setMode(mode === "login" ? "signup" : "login");
      $("forgot").onclick = () => {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
          notice.textContent = "Enter your email first and we’ll send a reset link.";
          email.focus();
          return;
        }
        notice.style.color = "#cde8df";
        notice.textContent = "Reset instructions have been sent.";
      };

      form.onsubmit = (event) => {
        event.preventDefault();
        notice.style.color = "";
        if (mode === "signup" && name.value.trim().length < 2) {
          notice.textContent = "Please enter your full name.";
          name.focus();
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
          notice.textContent = "Please enter a valid email address.";
          email.focus();
          return;
        }
        if (password.value.length < 6) {
          notice.textContent = "Password must contain at least 6 characters.";
          password.focus();
          return;
        }
        if ($("remember").checked) localStorage.setItem("northstar-email", email.value.trim());
        else localStorage.removeItem("northstar-email");

        $("successTitle").textContent = mode === "signup" ? "Account created." : "Welcome back.";
        $("successCopy").textContent = mode === "signup"
          ? "Your new workspace is ready."
          : "You’re signed in and ready to continue.";
        auth.classList.add("hidden");
        success.classList.add("visible");
      };

      $("back").onclick = () => {
        success.classList.remove("visible");
        auth.classList.remove("hidden");
        password.value = "";
        setMode("login");
      };
    })();
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.ico") return new Response(null, { status: 204 });
    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("Not found", { status: 404 });
    }
    return new Response(page, {
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "cache-control": "no-store, no-cache, must-revalidate",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin"
      }
    });
  }
};
