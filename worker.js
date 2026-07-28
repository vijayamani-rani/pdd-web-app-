const page = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#090713">
  <title>Shrunh — Your private space</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Manrope:wght@500;600;700&display=swap');

    :root {
      --ink: #f8f6ff;
      --muted: #a7a1b8;
      --line: rgba(255,255,255,.12);
      --violet: #a878ff;
      --cyan: #6fe7ed;
      --rose: #ff88cc;
      --panel: rgba(20,17,35,.68);
    }

    * { box-sizing: border-box; }
    html, body { margin: 0; min-width: 320px; min-height: 100%; }
    body { color: var(--ink); background: #090713; font-family: "DM Sans", sans-serif; }
    button, input { font: inherit; }
    button { cursor: pointer; }

    .page {
      position: relative;
      isolation: isolate;
      min-height: 100svh;
      display: grid;
      place-items: center;
      overflow: hidden;
      padding: 36px 18px;
      background:
        radial-gradient(circle at 17% 12%, rgba(71,45,128,.3), transparent 30%),
        radial-gradient(circle at 83% 84%, rgba(26,109,118,.2), transparent 32%),
        linear-gradient(145deg, #0d0a19 0%, #07060e 53%, #0d091a 100%);
    }

    .noise {
      position: absolute;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      opacity: .13;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.45'/%3E%3C/svg%3E");
    }

    .aura {
      position: absolute;
      z-index: -3;
      width: min(820px, 95vw);
      height: min(820px, 95vw);
      border-radius: 50%;
      background: conic-gradient(from 30deg, rgba(111,231,237,.12), rgba(168,120,255,.24), rgba(255,136,204,.1), rgba(111,231,237,.12));
      filter: blur(74px);
      animation: breathe 8s ease-in-out infinite;
    }

    .orbit {
      position: absolute;
      z-index: -2;
      width: min(760px, 86vw);
      aspect-ratio: 1;
      border: 1px solid rgba(185,157,255,.12);
      border-radius: 50%;
      transform: rotate(-18deg);
    }

    .orbit::before, .orbit::after {
      content: "";
      position: absolute;
      border-radius: 50%;
      border: 1px solid rgba(112,222,233,.1);
    }

    .orbit::before { inset: 72px; }
    .orbit::after { inset: 150px; border-color: rgba(255,129,203,.08); }

    .crystal {
      position: absolute;
      z-index: -1;
      border: 1px solid rgba(255,255,255,.22);
      background: linear-gradient(145deg, rgba(206,173,255,.3), rgba(112,226,234,.08) 48%, rgba(36,22,64,.3));
      box-shadow: inset 0 1px 1px rgba(255,255,255,.32), 0 24px 70px rgba(46,28,86,.36);
      backdrop-filter: blur(10px);
      animation: drift 7s ease-in-out infinite;
    }

    .crystal.one {
      width: 170px;
      height: 170px;
      left: max(4vw, calc(50% - 455px));
      top: 16%;
      border-radius: 42% 58% 66% 34% / 45% 38% 62% 55%;
      transform: rotate(18deg);
    }

    .crystal.two {
      width: 124px;
      height: 124px;
      right: max(5vw, calc(50% - 430px));
      bottom: 14%;
      border-radius: 62% 38% 44% 56% / 36% 61% 39% 64%;
      transform: rotate(-24deg);
      animation-delay: -3s;
    }

    .card-shell {
      position: relative;
      width: min(470px, 94vw);
      padding: 1px;
      border-radius: 34px;
      background: linear-gradient(135deg, rgba(255,255,255,.45), rgba(168,120,255,.08) 35%, rgba(111,231,237,.35) 76%, rgba(255,255,255,.08));
      box-shadow: 0 38px 100px rgba(0,0,0,.52), 0 0 80px rgba(126,82,207,.08);
    }

    .card {
      position: relative;
      min-height: 650px;
      padding: 35px 38px 30px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-radius: 33px;
      background:
        radial-gradient(circle at 100% 0, rgba(111,231,237,.08), transparent 27%),
        radial-gradient(circle at 0 100%, rgba(168,120,255,.11), transparent 34%),
        var(--panel);
      backdrop-filter: blur(30px) saturate(150%);
      -webkit-backdrop-filter: blur(30px) saturate(150%);
    }

    .card::before {
      content: "";
      position: absolute;
      top: 0;
      left: 13%;
      width: 46%;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,.9), transparent);
    }

    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 38px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 11px;
      font: 700 15px "Manrope", sans-serif;
      letter-spacing: .12em;
    }

    .brand-mark {
      position: relative;
      width: 34px;
      height: 34px;
      border: 1px solid rgba(255,255,255,.3);
      border-radius: 12px;
      background: linear-gradient(145deg, rgba(168,120,255,.55), rgba(111,231,237,.2));
      box-shadow: inset 0 1px 1px rgba(255,255,255,.45), 0 8px 25px rgba(125,83,204,.24);
      transform: rotate(9deg);
    }

    .brand-mark::before, .brand-mark::after {
      content: "";
      position: absolute;
      width: 15px;
      height: 5px;
      left: 8px;
      border-radius: 5px;
      background: white;
      transform: rotate(-45deg);
    }

    .brand-mark::before { top: 9px; }
    .brand-mark::after { top: 18px; left: 12px; opacity: .48; }

    .secure {
      display: flex;
      align-items: center;
      gap: 7px;
      color: #b9b4c7;
      font-size: 10px;
      letter-spacing: .06em;
      text-transform: uppercase;
    }

    .secure i {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #72ead1;
      box-shadow: 0 0 0 4px rgba(114,234,209,.08), 0 0 14px rgba(114,234,209,.8);
    }

    .eyebrow {
      margin: 0 0 11px;
      color: #bda1ed;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: .15em;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
      font: 600 38px/1.12 "Manrope", sans-serif;
      letter-spacing: -.045em;
    }

    .intro {
      margin: 12px 0 28px;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.55;
    }

    form { display: block; }

    label {
      display: block;
      margin-bottom: 17px;
    }

    label > span {
      display: block;
      margin: 0 0 8px 3px;
      color: #c7c2d2;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: .04em;
    }

    .field {
      position: relative;
    }

    .field svg {
      position: absolute;
      top: 50%;
      left: 16px;
      width: 17px;
      transform: translateY(-50%);
      fill: none;
      stroke: #858094;
      stroke-width: 1.5;
      pointer-events: none;
    }

    input {
      width: 100%;
      height: 54px;
      padding: 0 16px 0 45px;
      border: 1px solid rgba(255,255,255,.11);
      border-radius: 15px;
      outline: none;
      color: var(--ink);
      background: rgba(255,255,255,.045);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.03);
      font-size: 14px;
      transition: border .2s, background .2s, box-shadow .2s;
    }

    input::placeholder { color: #676274; }
    input:focus {
      border-color: rgba(171,126,255,.65);
      background: rgba(255,255,255,.065);
      box-shadow: 0 0 0 4px rgba(168,120,255,.08);
    }

    .form-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 25px;
      margin: -2px 2px 15px;
    }

    .remember {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #8f899d;
      font-size: 11px;
      cursor: pointer;
    }

    .remember input { display: none; }
    .remember b {
      width: 15px;
      height: 15px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255,255,255,.18);
      border-radius: 5px;
      background: rgba(255,255,255,.05);
      font-size: 9px;
      font-weight: 500;
    }

    .remember input:checked + b {
      border-color: transparent;
      background: linear-gradient(135deg, var(--violet), #7652d8);
    }

    .forgot, .swap button {
      padding: 0;
      border: 0;
      color: #c6a7fb;
      background: none;
      font-weight: 600;
    }

    .forgot { font-size: 11px; }
    .forgot:hover, .swap button:hover { color: white; }

    .notice {
      min-height: 18px;
      margin: -4px 3px 9px;
      color: #f2a9d4;
      font-size: 11px;
    }

    .submit {
      position: relative;
      width: 100%;
      height: 54px;
      overflow: hidden;
      border: 0;
      border-radius: 15px;
      color: #110c1c;
      background: linear-gradient(110deg, #d2b7ff 0%, #a878ff 45%, #7ee5e7 115%);
      box-shadow: 0 13px 28px rgba(126,86,211,.2), inset 0 1px 0 rgba(255,255,255,.65);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: .03em;
      transition: transform .2s, box-shadow .2s;
    }

    .submit::after {
      content: "→";
      position: absolute;
      right: 19px;
      font-size: 18px;
      font-weight: 400;
      transition: transform .2s;
    }

    .submit:hover {
      transform: translateY(-2px);
      box-shadow: 0 17px 36px rgba(126,86,211,.29), inset 0 1px 0 rgba(255,255,255,.65);
    }

    .submit:hover::after { transform: translateX(3px); }

    .swap {
      margin: auto 0 2px;
      text-align: center;
      color: #888294;
      font-size: 12px;
    }

    .swap button { margin-left: 5px; font-size: 12px; }

    .card-shell.dashboard-mode { width: min(960px, 96vw); }
    .card-shell.dashboard-mode .card { min-height: 670px; }
    .dashboard {
      flex: 1;
      display: none;
      grid-template-columns: 190px 1fr;
      gap: 32px;
    }
    .dashboard.visible { display: grid; }
    .sidebar {
      display: flex;
      flex-direction: column;
      padding: 17px;
      border: 1px solid var(--line);
      border-radius: 22px;
      background: rgba(255,255,255,.035);
    }
    .user-mini {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 3px 19px;
      margin-bottom: 12px;
      border-bottom: 1px solid var(--line);
    }
    .mini-avatar, .profile-avatar {
      display: grid;
      place-items: center;
      flex: 0 0 auto;
      border: 1px solid rgba(255,255,255,.22);
      color: white;
      background: linear-gradient(145deg, #a878ff, #326f86);
      box-shadow: inset 0 1px 1px rgba(255,255,255,.4);
      font-weight: 700;
    }
    .mini-avatar { width: 34px; height: 34px; border-radius: 11px; font-size: 12px; }
    .user-mini strong, .user-mini small { display: block; max-width: 110px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .user-mini strong { font-size: 12px; }
    .user-mini small { margin-top: 2px; color: var(--muted); font-size: 9px; }
    .nav-list { display: grid; gap: 7px; }
    .nav-button, .signout {
      width: 100%;
      height: 40px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 12px;
      border: 0;
      border-radius: 12px;
      color: #9690a5;
      background: transparent;
      font-size: 11px;
      font-weight: 600;
      text-align: left;
      transition: .2s;
    }
    .nav-button svg, .signout svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.6; }
    .nav-button:hover, .nav-button.active { color: white; background: rgba(168,120,255,.13); }
    .nav-button.active { box-shadow: inset 0 0 0 1px rgba(168,120,255,.18); }
    .signout { margin-top: auto; color: #b68fa8; }
    .signout:hover { color: #ffc0df; background: rgba(255,120,190,.08); }
    .content { min-width: 0; }
    .dashboard-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 28px;
    }
    .dashboard-top h2 { margin: 0; font: 600 27px "Manrope",sans-serif; letter-spacing: -.035em; }
    .dashboard-top p { margin: 5px 0 0; color: var(--muted); font-size: 11px; }
    .languages {
      display: flex;
      gap: 6px;
      padding: 5px;
      border: 1px solid var(--line);
      border-radius: 13px;
      background: rgba(255,255,255,.035);
    }
    .lang {
      height: 32px;
      padding: 0 10px;
      border: 0;
      border-radius: 9px;
      color: #8e899d;
      background: transparent;
      font-size: 10px;
      transition: .2s;
    }
    .lang:hover, .lang.active { color: white; background: rgba(255,255,255,.08); }
    .pane { display: none; animation: pane-in .28s ease both; }
    .pane.active { display: block; }
    .hero-panel {
      position: relative;
      overflow: hidden;
      padding: 27px;
      margin-bottom: 17px;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 23px;
      background: linear-gradient(120deg, rgba(168,120,255,.18), rgba(111,231,237,.07));
    }
    .hero-panel::after {
      content: "";
      position: absolute;
      width: 170px;
      height: 170px;
      right: -55px;
      top: -70px;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 45% 55% 65% 35%;
      background: linear-gradient(145deg, rgba(111,231,237,.18), rgba(168,120,255,.22));
      transform: rotate(24deg);
    }
    .hero-panel .eyebrow { margin-bottom: 8px; }
    .hero-panel h3 { position: relative; z-index: 1; max-width: 390px; margin: 0; font: 600 26px/1.2 "Manrope",sans-serif; letter-spacing: -.035em; }
    .hero-panel p { position: relative; z-index: 1; max-width: 410px; margin: 10px 0 0; color: #aaa5b6; font-size: 11px; line-height: 1.6; }
    .stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
    .stat, .history-item, .profile-card {
      border: 1px solid var(--line);
      background: rgba(255,255,255,.033);
    }
    .stat { padding: 18px; border-radius: 17px; }
    .stat span { display: block; color: #8f899d; font-size: 9px; text-transform: uppercase; letter-spacing: .09em; }
    .stat strong { display: block; margin-top: 7px; font: 600 21px "Manrope",sans-serif; }
    .history-list { display: grid; gap: 10px; }
    .history-item { display: flex; align-items: center; gap: 13px; padding: 14px; border-radius: 15px; }
    .history-icon { width: 35px; height: 35px; display: grid; place-items: center; border-radius: 11px; background: rgba(168,120,255,.12); color: #c3a8f5; font-size: 14px; }
    .history-item div { min-width: 0; }
    .history-item strong, .history-item small { display: block; }
    .history-item strong { font-size: 11px; }
    .history-item small { margin-top: 3px; color: var(--muted); font-size: 9px; }
    .history-item time { margin-left: auto; color: #777181; font-size: 9px; }
    .profile-card { display: flex; align-items: center; gap: 20px; padding: 24px; border-radius: 20px; }
    .profile-avatar { width: 70px; height: 70px; border-radius: 23px; font-size: 23px; }
    .profile-card h3 { margin: 0; font: 600 20px "Manrope",sans-serif; }
    .profile-card p { margin: 6px 0 0; color: var(--muted); font-size: 11px; }
    .profile-details { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
    .detail { padding: 15px; border: 1px solid var(--line); border-radius: 15px; background: rgba(255,255,255,.025); }
    .detail span, .detail strong { display: block; }
    .detail span { color: #817b8d; font-size: 9px; text-transform: uppercase; letter-spacing: .08em; }
    .detail strong { margin-top: 6px; font-size: 11px; }
    @keyframes pane-in { from { opacity: 0; transform: translateY(6px); } }

    .hidden { display: none !important; }

    @keyframes breathe {
      50% { transform: scale(1.1) rotate(12deg); opacity: .8; }
    }

    @keyframes drift {
      50% { translate: 0 -14px; rotate: 7deg; }
    }

    @media (max-width: 540px) {
      .page { padding: 18px 12px; }
      .card-shell { border-radius: 29px; }
      .card { min-height: min(650px, calc(100svh - 36px)); padding: 28px 24px 24px; border-radius: 28px; }
      .brand-row { margin-bottom: 30px; }
      h1 { font-size: 33px; }
      .intro { margin-bottom: 24px; }
      .crystal.one { left: -80px; top: 8%; }
      .crystal.two { right: -55px; bottom: 5%; }
      .card-shell.dashboard-mode { width: 96vw; }
      .card-shell.dashboard-mode .card { padding: 20px; min-height: calc(100svh - 36px); }
      .dashboard { grid-template-columns: 1fr; gap: 17px; }
      .sidebar { padding: 9px; }
      .user-mini { display: none; }
      .nav-list { grid-template-columns: repeat(3,1fr); }
      .nav-button { justify-content: center; padding: 0 7px; }
      .signout { justify-content: center; margin-top: 8px; }
      .dashboard-top { display: block; margin-bottom: 20px; }
      .languages { margin-top: 15px; width: fit-content; }
      .stats { grid-template-columns: 1fr; }
      .hero-panel { padding: 22px; }
      .hero-panel h3 { font-size: 22px; max-width: 260px; }
      .profile-details { grid-template-columns: 1fr; }
    }

    @media (max-height: 720px) and (min-width: 541px) {
      .card { min-height: 620px; padding-top: 27px; }
      .brand-row { margin-bottom: 25px; }
      .intro { margin-bottom: 20px; }
      label { margin-bottom: 13px; }
      input, .submit { height: 50px; }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation: none !important; transition: none !important; }
    }
  </style>
</head>
<body>
  <main class="page">
    <div class="noise"></div>
    <div class="aura"></div>
    <div class="orbit"></div>
    <div class="crystal one"></div>
    <div class="crystal two"></div>

    <div class="card-shell">
      <section class="card">
        <header class="brand-row">
          <div class="brand"><i class="brand-mark"></i><span>SHRUNH</span></div>
          <span class="secure"><i></i> Secure space</span>
        </header>

        <div id="auth">
          <p id="eyebrow" class="eyebrow">Your space is waiting</p>
          <h1 id="title">Welcome back.</h1>
          <p id="intro" class="intro">Sign in to continue to your private workspace.</p>

          <form id="form" novalidate>
            <label id="nameField" class="hidden">
              <span>FULL NAME</span>
              <div class="field">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>
                <input id="name" placeholder="Rahul Sharma" autocomplete="name">
              </div>
            </label>

            <label>
              <span>EMAIL ADDRESS</span>
              <div class="field">
                <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
                <input id="email" type="email" placeholder="you@example.com" autocomplete="email">
              </div>
            </label>

            <label id="passwordField">
              <span>PASSWORD</span>
              <div class="field">
                <svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
                <input id="password" type="password" placeholder="••••••••" autocomplete="current-password">
              </div>
            </label>

            <div id="formMeta" class="form-meta">
              <label class="remember"><input type="checkbox" checked><b>✓</b> Keep me signed in</label>
              <button id="forgot" class="forgot" type="button">Forgot password?</button>
            </div>

            <p id="notice" class="notice"></p>
            <button id="submit" class="submit" type="submit">Enter your space</button>
          </form>
        </div>

        <div id="dashboard" class="dashboard">
          <aside class="sidebar">
            <div class="user-mini">
              <span id="miniAvatar" class="mini-avatar">R</span>
              <div><strong id="miniName">Rahul</strong><small id="miniEmail">you@example.com</small></div>
            </div>
            <nav class="nav-list">
              <button class="nav-button active" data-pane="home">
                <svg viewBox="0 0 24 24"><path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10M9 21v-7h6v7"/></svg>
                <span id="navHome">Home</span>
              </button>
              <button class="nav-button" data-pane="history">
                <svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>
                <span id="navHistory">History</span>
              </button>
              <button class="nav-button" data-pane="profile">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>
                <span id="navProfile">Profile</span>
              </button>
            </nav>
            <button id="logout" class="signout">
              <svg viewBox="0 0 24 24"><path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/></svg>
              <span id="signOut">Sign out</span>
            </button>
          </aside>

          <section class="content">
            <div class="dashboard-top">
              <div><h2 id="pageTitle">Home</h2><p id="pageSub">Your personal space at a glance.</p></div>
              <div class="languages" aria-label="Choose language">
                <button class="lang active" data-lang="en">🇺🇸 English</button>
                <button class="lang" data-lang="ja">🇯🇵 日本語</button>
                <button class="lang" data-lang="hi">🇮🇳 हिन्दी</button>
              </div>
            </div>

            <div id="homePane" class="pane active">
              <div class="hero-panel">
                <p id="homeEyebrow" class="eyebrow">Welcome home</p>
                <h3 id="homeWelcome">Good to see you, Rahul.</h3>
                <p id="homeCopy">Everything you need is gathered into one calm, private space.</p>
              </div>
              <div class="stats">
                <div class="stat"><span id="statSessions">Sessions</span><strong>12</strong></div>
                <div class="stat"><span id="statActive">Active days</span><strong>08</strong></div>
                <div class="stat"><span id="statSecurity">Security</span><strong id="protected">Protected</strong></div>
              </div>
            </div>

            <div id="historyPane" class="pane">
              <div class="history-list">
                <article class="history-item"><span class="history-icon">✓</span><div><strong id="historyLogin">Successful login</strong><small id="historyLoginSub">Chrome on Windows</small></div><time id="historyNow">Just now</time></article>
                <article class="history-item"><span class="history-icon">↗</span><div><strong id="historyProfile">Profile viewed</strong><small id="historyProfileSub">Account information</small></div><time id="historyYesterday">Yesterday</time></article>
                <article class="history-item"><span class="history-icon">⌘</span><div><strong id="historyCreated">Account created</strong><small id="historyCreatedSub">Welcome to Shrunh</small></div><time>Jul 28</time></article>
              </div>
            </div>

            <div id="profilePane" class="pane">
              <div class="profile-card">
                <span id="profileAvatar" class="profile-avatar">R</span>
                <div><h3 id="profileName">Rahul</h3><p id="profileEmail">you@example.com</p></div>
              </div>
              <div class="profile-details">
                <div class="detail"><span id="profileStatusLabel">Account status</span><strong id="profileStatus">Active & protected</strong></div>
                <div class="detail"><span id="profileLanguageLabel">Language</span><strong id="profileLanguage">English (US)</strong></div>
              </div>
            </div>
          </section>
        </div>

        <p id="swap" class="swap">New to Shrunh? <button type="button">Create an account</button></p>
      </section>
    </div>
  </main>

  <script>
    (() => {
      let view = "login";
      let saved = JSON.parse(localStorage.getItem("shrunh-user") || "null");
      let language = "en";
      const $ = (id) => document.getElementById(id);
      const ui = {
        auth: $("auth"), dashboard: $("dashboard"), eyebrow: $("eyebrow"), title: $("title"),
        intro: $("intro"), form: $("form"), formMeta: $("formMeta"), nameField: $("nameField"),
        passwordField: $("passwordField"), forgot: $("forgot"), notice: $("notice"),
        submit: $("submit"), swap: $("swap"), name: $("name"), email: $("email"),
        password: $("password")
      };

      const copy = {
        login: ["Your space is waiting", "Welcome back.", "Sign in to continue to your private workspace.", "Enter your space"],
        signup: ["Begin something beautiful", "Create your account.", "A focused space designed around the way you work.", "Create account"],
        forgot: ["Account recovery", "Find your way back.", "Enter your email and we’ll send a secure reset link.", "Send reset link"]
      };

      const setView = (next) => {
        view = next;
        ui.notice.textContent = "";
        ui.password.value = "";
        const words = copy[next];
        ui.eyebrow.textContent = words[0];
        ui.title.textContent = words[1];
        ui.intro.textContent = words[2];
        ui.submit.textContent = words[3];
        ui.nameField.classList.toggle("hidden", next !== "signup");
        ui.passwordField.classList.toggle("hidden", next === "forgot");
        ui.formMeta.classList.toggle("hidden", next !== "login");
        ui.swap.firstChild.textContent = next === "login" ? "New to Shrunh? " : next === "signup" ? "Already have an account? " : "Remember your password? ";
        ui.swap.querySelector("button").textContent = next === "login" ? "Create an account" : "Sign in";
      };

      ui.swap.querySelector("button").onclick = () => setView(view === "login" ? "signup" : "login");
      ui.forgot.onclick = () => setView("forgot");

      ui.form.onsubmit = (event) => {
        event.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ui.email.value)) {
          ui.notice.textContent = "Please enter a valid email address.";
          return;
        }
        if (view !== "forgot" && ui.password.value.length < 6) {
          ui.notice.textContent = "Password must contain at least 6 characters.";
          return;
        }
        if (view === "signup" && ui.name.value.trim().length < 2) {
          ui.notice.textContent = "Please enter your full name.";
          return;
        }
        if (view === "forgot") {
          ui.notice.textContent = "Reset instructions are on their way.";
          return;
        }

        const user = {
          name: view === "signup" ? ui.name.value.trim() : (saved?.name || "Rahul"),
          email: ui.email.value
        };
        localStorage.setItem("shrunh-user", JSON.stringify(user));
        saved = user;
        ui.auth.classList.add("hidden");
        ui.swap.classList.add("hidden");
        ui.dashboard.classList.add("visible");
        document.querySelector(".card-shell").classList.add("dashboard-mode");
        updateUser(user);
        translate(language);
      };

      $("logout").onclick = () => {
        ui.dashboard.classList.remove("visible");
        document.querySelector(".card-shell").classList.remove("dashboard-mode");
        ui.auth.classList.remove("hidden");
        ui.swap.classList.remove("hidden");
        setView("login");
      };

      const translations = {
        en: {
          navHome:"Home", navHistory:"History", navProfile:"Profile", signOut:"Sign out",
          homeTitle:"Home", homeSub:"Your personal space at a glance.", historyTitle:"History", historySub:"A clear record of recent activity.",
          profileTitle:"Profile", profileSub:"Your personal account information.", homeEyebrow:"Welcome home",
          homeHello:"Good to see you, {name}.", homeCopy:"Everything you need is gathered into one calm, private space.",
          sessions:"Sessions", active:"Active days", security:"Security", protected:"Protected",
          login:"Successful login", loginSub:"Chrome on Windows", now:"Just now", profileViewed:"Profile viewed",
          profileViewedSub:"Account information", yesterday:"Yesterday", created:"Account created", createdSub:"Welcome to Shrunh",
          statusLabel:"Account status", status:"Active & protected", languageLabel:"Language", language:"English (US)"
        },
        ja: {
          navHome:"ホーム", navHistory:"履歴", navProfile:"プロフィール", signOut:"ログアウト",
          homeTitle:"ホーム", homeSub:"あなたのパーソナルスペース。", historyTitle:"履歴", historySub:"最近のアクティビティ。",
          profileTitle:"プロフィール", profileSub:"アカウント情報。", homeEyebrow:"おかえりなさい",
          homeHello:"お会いできて嬉しいです、{name}。", homeCopy:"必要なものを、静かで安全な場所にまとめました。",
          sessions:"セッション", active:"利用日数", security:"セキュリティ", protected:"保護済み",
          login:"ログイン成功", loginSub:"Windows の Chrome", now:"たった今", profileViewed:"プロフィールを表示",
          profileViewedSub:"アカウント情報", yesterday:"昨日", created:"アカウント作成", createdSub:"Shrunhへようこそ",
          statusLabel:"アカウント状態", status:"有効・保護済み", languageLabel:"言語", language:"日本語"
        },
        hi: {
          navHome:"होम", navHistory:"इतिहास", navProfile:"प्रोफ़ाइल", signOut:"साइन आउट",
          homeTitle:"होम", homeSub:"आपकी निजी जगह एक नज़र में।", historyTitle:"इतिहास", historySub:"हाल की गतिविधियों का रिकॉर्ड।",
          profileTitle:"प्रोफ़ाइल", profileSub:"आपकी व्यक्तिगत खाता जानकारी।", homeEyebrow:"घर में स्वागत है",
          homeHello:"आपसे मिलकर अच्छा लगा, {name}।", homeCopy:"आपकी ज़रूरत की हर चीज़ एक शांत और सुरक्षित जगह पर है।",
          sessions:"सत्र", active:"सक्रिय दिन", security:"सुरक्षा", protected:"सुरक्षित",
          login:"सफल लॉगिन", loginSub:"Windows पर Chrome", now:"अभी", profileViewed:"प्रोफ़ाइल देखी",
          profileViewedSub:"खाता जानकारी", yesterday:"कल", created:"खाता बनाया गया", createdSub:"Shrunh में स्वागत है",
          statusLabel:"खाता स्थिति", status:"सक्रिय और सुरक्षित", languageLabel:"भाषा", language:"हिन्दी"
        }
      };

      const paneTitles = {
        home: ["homeTitle","homeSub"],
        history: ["historyTitle","historySub"],
        profile: ["profileTitle","profileSub"]
      };

      function updateUser(user) {
        const initial = (user.name || "R").slice(0,1).toUpperCase();
        ["miniAvatar","profileAvatar"].forEach(id => $(id).textContent = initial);
        $("miniName").textContent = user.name;
        $("profileName").textContent = user.name;
        $("miniEmail").textContent = user.email;
        $("profileEmail").textContent = user.email;
      }

      function currentPane() {
        return document.querySelector(".nav-button.active")?.dataset.pane || "home";
      }

      function translate(nextLanguage) {
        language = nextLanguage;
        const t = translations[language];
        const ids = {
          navHome:"navHome",navHistory:"navHistory",navProfile:"navProfile",signOut:"signOut",
          homeEyebrow:"homeEyebrow",homeCopy:"homeCopy",sessions:"statSessions",active:"statActive",
          security:"statSecurity",protected:"protected",login:"historyLogin",loginSub:"historyLoginSub",
          now:"historyNow",profileViewed:"historyProfile",profileViewedSub:"historyProfileSub",
          yesterday:"historyYesterday",created:"historyCreated",createdSub:"historyCreatedSub",
          statusLabel:"profileStatusLabel",status:"profileStatus",languageLabel:"profileLanguageLabel",language:"profileLanguage"
        };
        Object.entries(ids).forEach(([key,id]) => $(id).textContent = t[key]);
        $("homeWelcome").textContent = t.homeHello.replace("{name}", saved?.name || "Rahul");
        const keys = paneTitles[currentPane()];
        $("pageTitle").textContent = t[keys[0]];
        $("pageSub").textContent = t[keys[1]];
        document.documentElement.lang = language === "ja" ? "ja" : language === "hi" ? "hi" : "en";
      }

      document.querySelectorAll(".nav-button").forEach(button => button.onclick = () => {
        document.querySelectorAll(".nav-button").forEach(item => item.classList.remove("active"));
        document.querySelectorAll(".pane").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        $(button.dataset.pane + "Pane").classList.add("active");
        translate(language);
      });

      document.querySelectorAll(".lang").forEach(button => button.onclick = () => {
        document.querySelectorAll(".lang").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        translate(button.dataset.lang);
      });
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
