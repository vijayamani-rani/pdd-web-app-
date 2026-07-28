const page = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#130020">
  <title>Shrunh — Login</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600&display=swap');
    :root{--white:#f8f2ff;--soft:#d9c5eb;--violet:#a960f1;--deep:#19002b}
    *{box-sizing:border-box}
    html,body{margin:0;min-width:320px;min-height:100%;font-family:Rajdhani,system-ui,sans-serif}
    body{color:var(--white);background:#100019}
    button,input{font:inherit}
    button{cursor:pointer}
    .page{position:relative;isolation:isolate;min-height:100svh;display:grid;place-items:center;overflow:hidden;padding:32px 18px;background:radial-gradient(circle at 50% 50%,#3b075d 0,transparent 38%),linear-gradient(145deg,#170023,#08000d 55%,#25003d)}
    .orb{position:absolute;z-index:-3;width:760px;height:760px;border-radius:50%;background:#7026ac;filter:blur(130px);opacity:.18}
    .ribbon{position:absolute;z-index:-2;width:min(900px,90vw);height:190px;border:2px solid rgba(225,181,255,.65);border-radius:50%;background:linear-gradient(180deg,rgba(183,91,255,.48),rgba(64,5,111,.13),rgba(152,42,234,.45));box-shadow:inset 0 0 35px rgba(236,203,255,.27),0 0 30px rgba(150,54,235,.44)}
    .r1{top:7%;right:-24%;transform:rotate(27deg)}
    .r2{bottom:2%;left:-25%;transform:rotate(36deg)}
    .r3{width:390px;height:650px;right:-190px;bottom:-120px;transform:rotate(15deg)}
    .card{position:relative;width:min(540px,94vw);min-height:680px;padding:40px 44px 34px;display:flex;flex-direction:column;border:1.5px solid rgba(239,218,255,.58);border-radius:58px;background:linear-gradient(140deg,rgba(61,10,95,.73),rgba(20,0,34,.78));box-shadow:inset 0 1px rgba(255,255,255,.22),0 32px 85px rgba(0,0,0,.43);backdrop-filter:blur(25px) saturate(135%)}
    .card:after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;opacity:.13;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
    .brand{height:128px;position:relative;text-align:center}
    .mark{position:absolute;left:50%;width:68px;height:25px;border:2px solid #e5cbfb;border-radius:14px;background:linear-gradient(135deg,#9b57e3,#29104b);transform:translateX(-64%) rotate(-47deg)}
    .mark.m1{top:4px}.mark.m2{top:45px;transform:translateX(-29%) rotate(-47deg);border-color:#8052a6}
    .brand strong{display:block;padding-top:91px;font-size:27px;font-weight:500;letter-spacing:.04em;text-shadow:0 2px 3px #000}
    h1{margin:7px 0 28px;text-align:center;font-size:34px;font-weight:500;letter-spacing:.02em;text-shadow:0 2px 3px #000}
    form{display:block}
    label{display:block;margin-bottom:22px}
    label span{display:block;margin:0 0 8px 12px;font-size:19px;font-weight:500}
    input{width:100%;height:62px;padding:0 18px;outline:0;border:2px solid rgba(255,255,255,.88);border-radius:14px;color:#fff;background:rgba(12,0,24,.24);font-size:19px;box-shadow:inset 0 0 20px rgba(94,18,150,.18);transition:.2s}
    input:focus{border-color:#c487ff;box-shadow:0 0 0 4px rgba(180,102,255,.17)}
    .forgot,.swap button{padding:0;border:0;color:#fff;background:none}
    .forgot{margin:-5px 0 22px 12px;font-size:18px}
    .forgot:hover,.swap button:hover{text-decoration:underline}
    .notice{min-height:18px;margin:-6px 10px 12px;color:#e4bfff;font-size:15px}
    .submit{width:100%;height:62px;border:2px solid #fff;border-radius:14px;color:#fff;background:linear-gradient(180deg,#b677f0,#8746c4);box-shadow:inset 0 2px 3px rgba(255,255,255,.23),0 8px 25px rgba(99,24,168,.35);font-size:29px;font-weight:600;letter-spacing:.05em;text-shadow:0 2px 3px rgba(0,0,0,.58);transition:.2s}
    .submit:hover{transform:translateY(-2px);filter:brightness(1.08)}
    .swap{margin:auto 0 14px;text-align:center;font-size:20px}
    .swap button{margin-left:5px;font-weight:600}
    .success{flex:1;display:none;flex-direction:column;justify-content:center;text-align:center}
    .success.visible{display:flex}
    .success p{margin:0 0 30px;color:var(--soft);font-size:20px}
    .hidden{display:none!important}
    @media(max-width:560px){.page{padding:20px 12px}.card{min-height:min(690px,calc(100svh - 40px));padding:30px 25px 25px;border-radius:43px}.brand{height:116px}h1{font-size:28px;margin-bottom:24px}label span{font-size:17px}input,.submit{height:58px}.submit{font-size:26px}.swap{font-size:17px}.ribbon{width:140vw}}
    @media(max-height:730px) and (min-width:561px){.card{min-height:630px;padding-top:24px}.brand{height:110px;transform:scale(.88)}h1{margin:0 0 18px}label{margin-bottom:16px}input{height:55px}.submit{height:57px}}
  </style>
</head>
<body>
  <main class="page">
    <div class="orb"></div><div class="ribbon r1"></div><div class="ribbon r2"></div><div class="ribbon r3"></div>
    <section class="card">
      <div class="brand"><i class="mark m1"></i><i class="mark m2"></i><strong>SHRUNH</strong></div>
      <div id="auth">
        <h1 id="title">Welcome Back, Rahul</h1>
        <form id="form" novalidate>
          <label id="nameField" class="hidden"><span>Full name</span><input id="name" autocomplete="name"></label>
          <label><span>Email address</span><input id="email" type="email" autocomplete="email"></label>
          <label id="passwordField"><span>Password</span><input id="password" type="password" autocomplete="current-password"></label>
          <button id="forgot" class="forgot" type="button">Forget Password ?</button>
          <p id="notice" class="notice"></p>
          <button id="submit" class="submit" type="submit">Login</button>
        </form>
      </div>
      <div id="success" class="success">
        <h1 id="welcome">Welcome!</h1>
        <p>You have successfully logged in.</p>
        <button id="logout" class="submit">Logout</button>
      </div>
      <p id="swap" class="swap">Are You New Member ? <button type="button">Sign UP</button></p>
    </section>
  </main>
  <script>
    (() => {
      let view = "login";
      const $ = (id) => document.getElementById(id);
      const ui = {auth:$("auth"),success:$("success"),title:$("title"),form:$("form"),nameField:$("nameField"),passwordField:$("passwordField"),forgot:$("forgot"),notice:$("notice"),submit:$("submit"),swap:$("swap"),name:$("name"),email:$("email"),password:$("password"),welcome:$("welcome")};
      const saved = JSON.parse(localStorage.getItem("shrunh-user") || "null");
      const setView = (next) => {
        view = next; ui.notice.textContent = ""; ui.password.value = "";
        ui.nameField.classList.toggle("hidden", next !== "signup");
        ui.passwordField.classList.toggle("hidden", next === "forgot");
        ui.forgot.classList.toggle("hidden", next !== "login");
        ui.title.textContent = next === "signup" ? "Create Your Account" : next === "forgot" ? "Forget Password?" : "Welcome Back, " + (saved?.name || "Rahul");
        ui.submit.textContent = next === "signup" ? "Sign Up" : next === "forgot" ? "Send Reset Link" : "Login";
        ui.swap.firstChild.textContent = next === "signup" ? "Already a member ? " : next === "forgot" ? "Remember password ? " : "Are You New Member ? ";
        ui.swap.querySelector("button").textContent = next === "login" ? "Sign UP" : "Login";
      };
      ui.swap.querySelector("button").onclick = () => setView(view === "login" ? "signup" : "login");
      ui.forgot.onclick = () => setView("forgot");
      ui.form.onsubmit = (event) => {
        event.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ui.email.value)) return ui.notice.textContent = "Enter a valid email address.";
        if (view !== "forgot" && ui.password.value.length < 6) return ui.notice.textContent = "Password must be at least 6 characters.";
        if (view === "signup" && ui.name.value.trim().length < 2) return ui.notice.textContent = "Enter your full name.";
        if (view === "forgot") return ui.notice.textContent = "Reset link sent. Check your email.";
        const user = {name:view === "signup" ? ui.name.value.trim() : (saved?.name || "Rahul"),email:ui.email.value};
        localStorage.setItem("shrunh-user", JSON.stringify(user));
        ui.auth.classList.add("hidden"); ui.swap.classList.add("hidden"); ui.success.classList.add("visible"); ui.welcome.textContent = "Welcome, " + user.name + "!";
      };
      $("logout").onclick = () => {ui.success.classList.remove("visible");ui.auth.classList.remove("hidden");ui.swap.classList.remove("hidden");setView("login")};
    })();
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("Not found", { status: 404 });
    }
    return new Response(page, {
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "cache-control": "no-store, no-cache, must-revalidate",
        "x-content-type-options": "nosniff"
      }
    });
  }
};
