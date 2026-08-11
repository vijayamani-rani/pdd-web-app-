import { createRouter } from "./backend/router.js";

const page = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#78979a">
  <meta name="application-name" content="SignSpeak AI">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="SignSpeak">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="apple-touch-icon" sizes="192x192" href="/app-icon-192.png">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='8' y1='56' x2='56' y2='8'%3E%3Cstop stop-color='%235436df'/%3E%3Cstop offset='1' stop-color='%2316c9c2'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23g)' d='M14 52c-6 0-10-4-10-10V22a4 4 0 0 1 8 0v12h2V15a4 4 0 0 1 8 0v18h2V12a4 4 0 0 1 8 0v22h2V17a4 4 0 0 1 8 0v22l4-4a5 5 0 0 1 7 7l-9 10Z'/%3E%3Cpath d='M34 36h6c2 0 2-7 5-7s3 13 6 13 3-18 6-18 3 12 5 12' fill='none' stroke='%2316c9c2' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E">
  <title>SignSpeak AI</title>
  <style>
    @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap");

    :root {
      --white: #f7fbfa;
      --soft: rgba(247,251,250,.72);
      --faint: rgba(247,251,250,.5);
      --glass: rgba(229,235,226,.32);
      --glass-strong: rgba(230,235,227,.47);
      --dark-glass: rgba(19,40,45,.68);
      --storm: url("__STORM_DATA_URL__");
    }

    * { box-sizing: border-box; }
    html, body { min-width: 320px; min-height: 100%; margin: 0; }
    html { -webkit-text-size-adjust: 100%; }
    button { font: inherit; }
    button, input { touch-action: manipulation; }
    [hidden] { display: none !important; }
    body {
      min-height: 100svh;
      display: grid;
      place-items: center;
      overflow: hidden;
      color: var(--white);
      background: #789597 var(--storm) center/cover fixed;
      font-family: "DM Sans", system-ui, sans-serif;
    }

    body::before {
      content: "";
      position: fixed;
      inset: -28px;
      z-index: -1;
      background:
        linear-gradient(rgba(119,151,153,.42), rgba(82,113,116,.4)),
        var(--storm) center/cover;
      filter: blur(12px) saturate(.72);
      transform: scale(1.05);
    }

    body::after {
      content: "";
      position: fixed;
      inset: 0;
      z-index: -1;
      background: rgba(109,143,146,.26);
      backdrop-filter: blur(2px);
    }

    .launch-screen {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: grid;
      place-items: center;
      overflow: hidden;
      background: #fff;
      opacity: 1;
      visibility: visible;
      transition: opacity .55s ease, visibility .55s ease;
    }
    .launch-screen.hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .launch-content {
      width: min(920px,92vw);
      display: grid;
      place-items: center;
      animation: launchReveal .8s cubic-bezier(.2,.8,.2,1) both;
    }
    .launch-logo {
      width: 100%;
      max-height: 78svh;
      display: block;
      object-fit: contain;
    }
    .launch-loader {
      width: min(210px,42vw);
      height: 3px;
      margin-top: -9vh;
      overflow: hidden;
      border-radius: 99px;
      background: #e9edf5;
    }
    .launch-loader::after {
      content: "";
      display: block;
      width: 42%;
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg,#5436df,#267ed7,#16c9c2);
      animation: launchLoading 1.15s ease-in-out infinite;
    }
    @keyframes launchReveal {
      from { opacity: 0; transform: scale(.94); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes launchLoading {
      from { transform: translateX(-110%); }
      to { transform: translateX(350%); }
    }

    .auth-screen {
      position: fixed;
      inset: 0;
      z-index: 9000;
      display: grid;
      grid-template-columns: minmax(0,1fr) minmax(440px,.95fr);
      overflow: hidden;
      color: #f6f8f7;
      background:
        linear-gradient(90deg,rgba(10,18,22,.16),rgba(8,15,19,.22) 40%,rgba(8,15,19,.5)),
        url("__LOGIN_DATA_URL__") center/cover;
    }
    .auth-screen::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        linear-gradient(180deg,rgba(8,14,17,.12),rgba(5,10,13,.42)),
        radial-gradient(circle at 34% 41%,transparent 0 20%,rgba(2,8,11,.13) 68%);
    }
    .login-brand {
      position: absolute;
      z-index: 2;
      top: 34px;
      left: 6vw;
      display: flex;
      align-items: center;
      gap: 10px;
      color: rgba(255,255,255,.88);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: .17em;
      text-transform: uppercase;
    }
    .login-brand-mark {
      width: 30px;
      height: 30px;
      display: grid;
      place-items: center;
      overflow: hidden;
      border-radius: 8px;
      background: white;
    }
    .login-brand-mark img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.7); }
    .login-intro {
      position: relative;
      z-index: 1;
      align-self: end;
      max-width: 550px;
      margin: 0 6vw 8vh;
    }
    .login-kicker {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 17px;
      color: rgba(241,246,245,.58);
      font-size: 10px;
      font-weight: 600;
      letter-spacing: .18em;
      text-transform: uppercase;
    }
    .login-kicker::before { content: ""; width: 30px; height: 1px; background: currentColor; }
    .login-intro h1 {
      max-width: 500px;
      margin: 0;
      font-size: clamp(38px,4.4vw,64px);
      font-weight: 500;
      line-height: 1.03;
      letter-spacing: -.05em;
    }
    .login-intro > p:last-child {
      max-width: 440px;
      margin: 21px 0 0;
      color: rgba(238,243,242,.72);
      font-size: 14px;
      line-height: 1.7;
    }
    .auth-card {
      position: relative;
      z-index: 1;
      min-height: 100svh;
      display: grid;
      place-items: center;
      padding: 48px clamp(36px,6vw,94px);
      border-left: 1px solid rgba(255,255,255,.08);
      color: white;
      background: linear-gradient(125deg,rgba(15,25,29,.58),rgba(14,23,27,.8));
      box-shadow: -24px 0 90px rgba(2,8,10,.18);
      backdrop-filter: blur(13px) saturate(90%);
    }
    .login-form-wrap { width: min(100%,450px); }
    .login-form-wrap h2 { margin: 0; font-size: clamp(33px,3vw,46px); font-weight: 500; letter-spacing: -.04em; }
    .login-form-wrap > p { margin: 12px 0 38px; color: rgba(232,238,237,.62); font-size: 13px; }
    .login-form { display: grid; text-align: left; }
    .login-field { position: relative; display: block; margin-bottom: 28px; }
    .login-field span {
      display: block;
      margin-bottom: 11px;
      color: rgba(232,238,237,.62);
      font-size: 12px;
    }
    .login-input {
      width: 100%;
      height: 42px;
      padding: 0 36px 9px 0;
      border: 0;
      border-bottom: 1px solid rgba(255,255,255,.22);
      border-radius: 0;
      outline: none;
      color: white;
      background: transparent;
      font-size: 14px;
    }
    .login-input::placeholder { color: rgba(237,242,241,.24); }
    .login-input:focus { border-color: rgba(232,244,241,.8); }
    .login-meta { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin: -5px 0 29px; }
    .login-remember { display: flex; align-items: center; gap: 8px; color: rgba(232,238,237,.62); font-size: 11px; }
    .login-remember input { accent-color: #54cfc4; }
    .forgot-login {
      padding: 0;
      border: 0;
      color: rgba(255,255,255,.55);
      background: transparent;
      font-size: 11px;
      cursor: pointer;
    }
    .login-status { min-height: 18px; margin: -15px 0 12px !important; color: #f1b8b3 !important; font-size: 11px !important; }
    .login-actions { display: flex; align-items: center; gap: 28px; }
    .signin-button {
      min-width: 145px;
      height: 44px;
      padding: 0 20px;
      border: 1px solid rgba(255,255,255,.4);
      border-radius: 99px;
      color: #172125;
      background: #dcebe8;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .create-login {
      padding: 2px 0;
      border: 0;
      color: rgba(238,243,242,.7);
      background: transparent;
      font-size: 11px;
      text-decoration: underline;
      text-underline-offset: 4px;
      cursor: pointer;
    }

    svg { display: block; }
    .icon { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

    .dashboard {
      width: calc(100vw - 32px);
      height: calc(100svh - 32px);
      min-height: 640px;
      display: grid;
      grid-template-columns: 88px minmax(0,1fr);
      overflow: hidden;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 27px;
      background:
        linear-gradient(90deg, rgba(12,31,36,.45), rgba(12,31,36,.13) 54%, rgba(23,39,40,.2)),
        var(--storm) center/cover;
      box-shadow: 0 35px 85px rgba(18,42,45,.3);
      isolation: isolate;
    }

    .sidebar {
      position: relative;
      z-index: 30;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 18px 0 82px;
      background: linear-gradient(180deg, rgba(27,54,58,.77), rgba(46,62,45,.63));
      border-right: 1px solid rgba(255,255,255,.08);
      backdrop-filter: blur(22px);
    }

    .logo {
      width: 62px;
      height: 50px;
      display: grid;
      place-items: center;
      margin-bottom: 22px;
      border: 0;
      overflow: hidden;
      border-radius: 13px;
      color: white;
      background: white;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 8px 22px rgba(3,19,25,.18);
    }
    .logo img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
      transform: scale(1.7);
    }
    .nav { width: 100%; display: grid; gap: 7px; }
    .nav-btn {
      position: relative;
      width: 100%;
      min-height: 57px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      align-items: center;
      justify-content: center;
      place-items: center;
      padding: 0;
      border: 0;
      color: rgba(255,255,255,.58);
      background: transparent;
      cursor: pointer;
      transition: color .2s, transform .2s;
    }
    .nav-btn .icon { width: 19px; height: 19px; }
    .nav-label { font-size: 9px; font-weight: 500; letter-spacing: .01em; }
    .nav-btn:hover { color: white; transform: translateY(-1px); }
    .nav-btn.active { color: white; }
    .nav-btn.active::before {
      content: "";
      position: absolute;
      left: 0;
      width: 4px;
      height: 22px;
      border-radius: 0 4px 4px 0;
      background: white;
      box-shadow: 0 0 12px rgba(255,255,255,.35);
    }
    .grid-icon { width: 17px; height: 17px; display: grid; grid-template-columns: repeat(2,7px); gap: 3px; }
    .grid-icon i { border-radius: 2px; background: currentColor; }
    .signout {
      position: absolute;
      right: 0;
      bottom: 16px;
      left: 0;
      z-index: 3;
      color: rgba(255,255,255,.7);
    }
    .signout:hover { color: #ffd9d4; }

    .content {
      position: relative;
      min-width: 0;
      overflow: hidden;
      padding: 17px 29px 20px 30px;
      display: grid;
      grid-template-rows: 72px minmax(0,1fr) 58px;
      background: linear-gradient(180deg, rgba(7,28,34,.04), rgba(5,21,25,.12));
    }

    .topbar { display: flex; align-items: flex-start; justify-content: space-between; }
    .welcome { padding-top: 2px; line-height: 1.3; }
    .welcome small { display: block; margin-bottom: 4px; color: var(--soft); font-size: 12px; }
    .welcome strong { font-size: 14px; font-weight: 500; }
    .tools { display: flex; align-items: center; gap: 10px; }
    .tool {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      padding: 0;
      border: 1px solid rgba(255,255,255,.08);
      border-radius: 50%;
      color: rgba(255,255,255,.84);
      background: rgba(168,190,188,.25);
      backdrop-filter: blur(12px);
      cursor: pointer;
      transition: background .2s, transform .2s;
    }
    .tool:hover { background: rgba(215,228,224,.32); transform: translateY(-2px); }
    .tool .icon { width: 17px; height: 17px; }
    .avatar {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      border: 2px solid rgba(255,255,255,.72);
      border-radius: 50%;
      color: #173038;
      background: linear-gradient(145deg,#f5dfcc 50%,#293e46 51%);
      box-shadow: inset 0 0 0 3px rgba(255,255,255,.16);
      font-size: 11px;
      font-weight: 600;
    }

    .workspace {
      min-height: 0;
      display: grid;
      grid-template-columns: minmax(0,1fr) 243px;
      gap: 24px;
    }

    .weather { min-width: 0; padding-top: 10px; display: flex; flex-direction: column; }
    .eyebrow {
      width: max-content;
      margin: 0 0 11px;
      padding: 7px 13px;
      border-radius: 18px;
      color: rgba(255,255,255,.88);
      background: rgba(144,167,166,.25);
      font-size: 11px;
      font-weight: 500;
      backdrop-filter: blur(10px);
    }
    h1 {
      max-width: 560px;
      margin: 0;
      font-size: clamp(40px,5vw,54px);
      font-weight: 400;
      line-height: 1.08;
      letter-spacing: -.045em;
      text-shadow: 0 4px 24px rgba(2,17,21,.18);
    }
    .summary {
      max-width: 390px;
      margin: 17px 0 23px;
      color: rgba(248,251,250,.74);
      font-size: 11.5px;
      line-height: 1.5;
    }

    .hours {
      max-width: 645px;
      display: grid;
      grid-template-columns: repeat(6,1fr);
      gap: 15px;
      margin-top: auto;
      padding: 0 8px 8px;
    }
    .hour { display: flex; align-items: center; gap: 5px; white-space: nowrap; }
    .hour strong { font-size: 25px; font-weight: 400; letter-spacing: -.04em; }
    .hour .icon { width: 17px; height: 17px; color: rgba(255,255,255,.82); }
    .hour.active strong { font-weight: 600; }

    .curve {
      width: 100%;
      height: 76px;
      margin: -1px 0 -3px;
      overflow: visible;
    }
    .curve .line { fill: none; stroke: rgba(246,251,250,.7); stroke-width: 2.2; }
    .curve .guide { stroke: rgba(255,255,255,.32); stroke-width: 1; }
    .curve .glow { fill: white; filter: drop-shadow(0 0 7px white); }

    .rail { min-width: 0; display: flex; flex-direction: column; gap: 17px; }
    .current-card, .city-card {
      border: 1px solid rgba(255,255,255,.12);
      color: white;
      background: linear-gradient(135deg, rgba(225,231,226,.48), rgba(177,185,169,.28));
      box-shadow: inset 0 1px 0 rgba(255,255,255,.12);
      backdrop-filter: blur(17px) saturate(.8);
    }
    .current-card { min-height: 166px; padding: 17px 19px 14px; border-radius: 23px; }
    .place { display: flex; align-items: center; gap: 9px; font-size: 14px; font-weight: 600; }
    .place .icon { width: 16px; height: 16px; fill: currentColor; stroke-width: 0; }
    .temperature { margin: 10px 0 10px; font-size: 65px; font-weight: 400; line-height: .95; letter-spacing: -.055em; }
    .metrics { display: flex; gap: 11px; color: rgba(255,255,255,.82); font-size: 10px; }
    .metric { display: flex; align-items: center; gap: 4px; white-space: nowrap; }
    .metric .icon { width: 15px; height: 15px; }

    .city-card {
      min-height: 91px;
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      padding: 13px 16px;
      border-radius: 17px;
      text-align: left;
      cursor: pointer;
      transition: transform .2s, background .2s;
    }
    .city-card:hover, .city-card.selected { transform: translateX(-4px); background: rgba(223,229,217,.5); }
    .country { display: block; margin-bottom: 5px; color: rgba(255,255,255,.62); font-size: 10px; }
    .city { display: block; font-size: 14px; font-weight: 600; }
    .condition { display: block; margin-top: 2px; color: rgba(255,255,255,.62); font-size: 10px; }
    .city-temp { display: flex; align-items: center; gap: 5px; font-size: 27px; letter-spacing: -.04em; }
    .city-temp .icon { width: 17px; height: 17px; color: rgba(255,255,255,.78); }

    .week {
      display: grid;
      grid-template-columns: repeat(6,1fr);
      align-items: end;
      padding: 0 8px;
      color: rgba(255,255,255,.72);
      font-size: 12px;
    }
    .week span { text-align: center; }
    .week span:first-child { text-align: left; }
    .week .selected { color: white; font-weight: 600; }

    .view-hidden { display: none !important; }

    .profile-view, .section-view {
      grid-row: 2 / 4;
      min-height: 0;
      overflow: auto;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,.28) transparent;
    }

    .profile-card {
      width: 100%;
      min-height: 100%;
      margin: 0 auto;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,.18);
      border-radius: 24px;
      background: linear-gradient(145deg, rgba(12,39,49,.72), rgba(22,32,46,.52));
      box-shadow: 0 18px 45px rgba(2,17,22,.2), inset 0 1px 0 rgba(255,255,255,.12);
      backdrop-filter: blur(22px);
    }

    .profile-head {
      padding: 16px 23px 0;
    }

    .profile-titlebar {
      display: grid;
      grid-template-columns: 32px 1fr 32px;
      align-items: center;
      margin-bottom: 14px;
    }
    .profile-titlebar strong { text-align: center; font-size: 15px; }
    .plain-btn {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      color: white;
      background: transparent;
      cursor: pointer;
    }
    .plain-btn:hover { background: rgba(255,255,255,.1); }

    .profile-overview {
      display: grid;
      grid-template-columns: 116px 1fr;
      align-items: center;
      gap: 25px;
    }
    .profile-avatar {
      width: 104px;
      height: 104px;
      display: grid;
      place-items: center;
      border: 5px solid rgba(255,255,255,.9);
      border-radius: 50%;
      color: white;
      background:
        radial-gradient(circle at 50% 44%, #eff5f3 0 12%, transparent 13%),
        linear-gradient(145deg,#111922,#34454c 55%,#05090d);
      box-shadow: inset 0 0 0 6px #0d151b, 0 8px 24px rgba(0,0,0,.2);
      font-size: 30px;
      font-weight: 600;
      letter-spacing: -.08em;
    }
    .profile-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
    .stat { text-align: center; }
    .stat strong { display: block; font-size: 24px; font-weight: 500; line-height: 1; }
    .stat span { display: block; margin-top: 5px; color: var(--soft); font-size: 11px; }

    .profile-bio { margin: 13px 0 0; color: rgba(255,255,255,.9); font-size: 12px; line-height: 1.45; }
    .profile-bio strong { display: block; margin-bottom: 3px; }
    .mutuals { display: flex; align-items: center; margin-top: 12px; color: var(--soft); font-size: 10px; }
    .mini-face {
      width: 27px;
      height: 27px;
      display: grid;
      place-items: center;
      margin-right: -7px;
      border: 2px solid rgba(17,37,45,.9);
      border-radius: 50%;
      color: white;
      background: linear-gradient(145deg,#c38f69,#384d59);
      font-size: 8px;
    }
    .mutuals span:last-child { margin-left: 14px; }

    .profile-actions { display: grid; grid-template-columns: 1fr 1fr 38px; gap: 8px; margin-top: 13px; }
    .profile-action {
      height: 37px;
      border: 0;
      border-radius: 10px;
      color: #15252a;
      background: rgba(247,250,249,.92);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .profile-action:hover { background: white; }

    .details-panel {
      margin-top: 17px;
      padding: 15px;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 16px;
      background: rgba(255,255,255,.06);
    }
    .details-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .details-heading strong { font-size: 13px; }
    .edit-profile {
      padding: 6px 10px;
      border: 1px solid rgba(255,255,255,.2);
      border-radius: 8px;
      color: white;
      background: rgba(255,255,255,.08);
      font-size: 10px;
      cursor: pointer;
    }
    .profile-details {
      display: grid;
      grid-template-columns: repeat(4,minmax(0,1fr));
      gap: 13px 18px;
    }
    .detail { min-width: 0; }
    .detail small {
      display: block;
      margin-bottom: 4px;
      color: rgba(255,255,255,.5);
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: .07em;
    }
    .detail span {
      display: block;
      overflow: hidden;
      color: rgba(255,255,255,.9);
      font-size: 11px;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .highlights { display: flex; gap: 24px; margin: 17px 0 14px; }
    .highlight { width: 66px; text-align: center; color: var(--soft); font-size: 10px; }
    .highlight-ring {
      width: 58px;
      height: 58px;
      display: grid;
      place-items: center;
      margin: 0 auto 6px;
      border: 2px solid rgba(255,255,255,.74);
      border-radius: 50%;
      background: rgba(255,255,255,.09);
      box-shadow: inset 0 0 0 3px rgba(8,25,32,.85);
      font-size: 18px;
    }

    .profile-tabs {
      height: 42px;
      display: grid;
      grid-template-columns: repeat(4,1fr);
      border-top: 1px solid rgba(255,255,255,.12);
      border-bottom: 1px solid rgba(255,255,255,.12);
    }
    .profile-tab {
      position: relative;
      display: grid;
      place-items: center;
      border: 0;
      color: rgba(255,255,255,.52);
      background: transparent;
      cursor: pointer;
    }
    .profile-tab.active { color: white; }
    .profile-tab.active::after {
      content: "";
      position: absolute;
      inset: auto 20% -1px;
      height: 2px;
      border-radius: 2px;
      background: white;
    }

    .post-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; background: rgba(255,255,255,.08); }
    .post {
      position: relative;
      min-height: 124px;
      overflow: hidden;
      background:
        linear-gradient(145deg, rgba(7,24,30,.1), rgba(3,14,18,.6)),
        var(--storm) center/cover;
    }
    .post:nth-child(2) { background-position: 20% center; filter: saturate(.7); }
    .post:nth-child(3) { background-position: 85% center; filter: sepia(.2); }
    .post:nth-child(4) { background-position: 50% 78%; filter: brightness(.8); }
    .post:nth-child(5) { background-position: 72% 30%; filter: hue-rotate(16deg); }
    .post:nth-child(6) { background-position: 8% 40%; filter: contrast(1.05); }
    .post span {
      position: absolute;
      inset: auto 8px 8px;
      color: white;
      font-size: 9px;
      font-weight: 600;
      text-shadow: 0 1px 6px black;
    }

    .section-view {
      display: grid;
      place-items: center;
    }
    .section-card {
      width: min(520px,100%);
      padding: 34px;
      border: 1px solid rgba(255,255,255,.16);
      border-radius: 24px;
      text-align: center;
      background: rgba(18,42,49,.48);
      backdrop-filter: blur(18px);
    }
    .section-card .icon { width: 35px; height: 35px; margin: 0 auto 17px; }
    .section-card h2 { margin: 0 0 8px; font-size: 28px; font-weight: 500; }
    .section-card p { margin: 0; color: var(--soft); font-size: 12px; line-height: 1.6; }

    .profile-view {
      height: 100%;
      max-height: 100%;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 3px 0 18px;
    }
    .profile-settings {
      width: min(900px,100%);
      margin: 0 auto;
      padding: 26px 30px 30px;
      border: 1px solid rgba(255,255,255,.17);
      border-radius: 24px;
      background: linear-gradient(145deg, rgba(10,32,40,.84), rgba(22,35,45,.72));
      box-shadow: 0 20px 55px rgba(2,17,22,.25), inset 0 1px 0 rgba(255,255,255,.1);
      backdrop-filter: blur(24px);
    }
    .settings-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 22px;
      padding-bottom: 22px;
      border-bottom: 1px solid rgba(255,255,255,.1);
    }
    .settings-heading {
      display: flex;
      align-items: flex-start;
      gap: 13px;
    }
    .settings-heading > .icon {
      width: 25px;
      height: 25px;
      margin-top: 2px;
      color: rgba(255,255,255,.68);
    }
    .settings-heading h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 500;
      letter-spacing: -.025em;
    }
    .settings-heading p {
      margin: 5px 0 0;
      color: rgba(255,255,255,.48);
      font-size: 12px;
    }
    .save-profile {
      min-width: 128px;
      height: 42px;
      padding: 0 18px;
      border: 1px solid rgba(255,255,255,.24);
      border-radius: 11px;
      color: #153037;
      background: rgba(230,241,237,.94);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: transform .2s, background .2s;
    }
    .save-profile:hover { transform: translateY(-1px); background: white; }

    .photo-section { padding: 22px 0 18px; }
    .settings-label {
      display: block;
      margin-bottom: 13px;
      color: rgba(255,255,255,.9);
      font-size: 12px;
      font-weight: 600;
    }
    .photo-row { display: flex; align-items: center; gap: 20px; }
    .photo-preview {
      width: 82px;
      height: 82px;
      flex: 0 0 82px;
      display: grid;
      place-items: center;
      overflow: hidden;
      border: 4px solid rgba(255,255,255,.7);
      border-radius: 50%;
      color: white;
      background: linear-gradient(145deg,#b88768,#213b47 58%,#071117);
      background-position: center;
      background-size: cover;
      font-size: 23px;
      font-weight: 600;
      box-shadow: 0 8px 22px rgba(0,0,0,.22);
    }
    .photo-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; }
    .file-input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
    .secondary-btn {
      height: 36px;
      display: inline-flex;
      align-items: center;
      padding: 0 15px;
      border: 1px solid rgba(255,255,255,.16);
      border-radius: 9px;
      color: white;
      background: rgba(255,255,255,.09);
      font-size: 11px;
      cursor: pointer;
    }
    .secondary-btn.outline { background: transparent; }
    .secondary-btn:hover { background: rgba(255,255,255,.15); }
    .photo-note { flex-basis: 100%; margin: 0; color: rgba(255,255,255,.4); font-size: 9px; }

    .settings-fields {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 17px 20px;
    }
    .settings-field { display: block; min-width: 0; }
    .settings-field.full { grid-column: 1/-1; }
    .settings-field > span {
      display: block;
      margin-bottom: 7px;
      color: rgba(255,255,255,.86);
      font-size: 11px;
      font-weight: 600;
    }
    .settings-input {
      width: 100%;
      height: 48px;
      padding: 0 15px;
      border: 1px solid rgba(255,255,255,.15);
      border-radius: 10px;
      outline: none;
      color: white;
      background: rgba(5,20,27,.34);
      font-size: 12px;
      transition: border-color .2s, box-shadow .2s;
    }
    .settings-input::placeholder { color: rgba(255,255,255,.24); }
    .settings-input:focus {
      border-color: rgba(208,232,227,.72);
      box-shadow: 0 0 0 3px rgba(208,232,227,.08);
    }
    .field-help {
      display: block;
      margin-top: 6px;
      color: rgba(255,255,255,.38);
      font-size: 9px;
      line-height: 1.4;
    }
    .password-divider {
      grid-column: 1/-1;
      margin-top: 3px;
      padding-top: 17px;
      border-top: 1px solid rgba(255,255,255,.1);
      color: rgba(255,255,255,.88);
      font-size: 12px;
      font-weight: 600;
    }
    .form-status {
      min-height: 17px;
      margin: 16px 0 0;
      color: #f5c3bd;
      font-size: 10px;
    }

    .dashboard.sign-ai-active {
      background:
        linear-gradient(125deg, rgba(1,5,12,.68), rgba(6,13,25,.59) 55%, rgba(19,9,31,.64)),
        var(--storm) center/cover;
    }
    .dashboard.sign-ai-active .content {
      background:
        radial-gradient(circle at 56% 43%, rgba(76,69,171,.13), transparent 32%),
        linear-gradient(135deg, rgba(1,5,11,.18), rgba(4,9,17,.34));
    }
    .dashboard.sign-ai-active .sidebar {
      background: linear-gradient(180deg, rgba(8,18,29,.9), rgba(24,16,40,.82));
    }
    .sign-ai-view {
      position: relative;
      grid-row: 2 / 4;
      min-height: 0;
      overflow: hidden;
      border: 1px solid rgba(141,133,255,.12);
      border-radius: 24px;
      background:
        radial-gradient(ellipse at 67% 22%, rgba(255,255,255,.035), transparent 40%),
        linear-gradient(115deg, transparent 37%, rgba(255,255,255,.025) 50%, transparent 63%),
        rgba(1,4,9,.46);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.04);
    }
    .holo-copy {
      position: absolute;
      z-index: 3;
      top: 27px;
      left: 30px;
    }
    .holo-copy small {
      color: #54d9cf;
      font-size: 9px;
      font-weight: 600;
      letter-spacing: .18em;
      text-transform: uppercase;
    }
    .holo-copy h2 {
      margin: 7px 0 5px;
      font-size: 27px;
      font-weight: 500;
      letter-spacing: -.035em;
    }
    .holo-copy p { margin: 0; color: rgba(255,255,255,.46); font-size: 11px; }

    .holo-stage {
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 510px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 21px;
    }
    .holo-particle {
      position: absolute;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: #7fa8ff;
      box-shadow: 0 0 6px 2px rgba(127,168,255,.9);
      opacity: .85;
      animation: holoTwinkle 3.2s ease-in-out infinite;
    }
    .holo-particle.p2 { width: 3px; height: 3px; animation-delay: .6s; }
    .holo-particle.p3 { animation-delay: 1.2s; }
    .holo-particle.p4 { width: 3px; height: 3px; animation-delay: 1.8s; }
    @keyframes holoTwinkle {
      0%,100% { opacity: .25; transform: scale(.8); }
      50% { opacity: 1; transform: scale(1.2); }
    }

    .holo-orb {
      position: relative;
      width: 260px;
      height: 260px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .holo-halo {
      position: absolute;
      width: 220px;
      height: 220px;
      border-radius: 50%;
      filter: blur(22px);
      background:
        radial-gradient(circle at 35% 30%, rgba(123,92,224,.55), transparent 60%),
        radial-gradient(circle at 65% 70%, rgba(63,214,201,.35), transparent 60%),
        radial-gradient(circle, rgba(74,110,224,.35), transparent 70%);
      animation: holoBreathe 4s ease-in-out infinite;
    }
    .holo-ring {
      position: absolute;
      width: 172px;
      height: 172px;
      border-radius: 50%;
      box-shadow: 0 0 0 1.5px rgba(255,255,255,.35), 0 0 18px 3px rgba(150,150,255,.35), inset 0 0 20px rgba(255,255,255,.08);
      animation: holoBreathe 4s ease-in-out infinite;
    }
    .holo-sphere {
      position: relative;
      width: 154px;
      height: 154px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 50%;
      background:
        radial-gradient(circle at 32% 28%, rgba(255,255,255,.55), transparent 30%),
        radial-gradient(circle at 70% 75%, rgba(63,214,201,.45), transparent 55%),
        radial-gradient(circle at 25% 75%, rgba(123,92,224,.55), transparent 55%),
        linear-gradient(160deg, rgba(40,30,60,.9), rgba(10,8,18,.95));
      box-shadow: inset 0 0 25px rgba(0,0,0,.55), inset 4px 4px 12px rgba(255,255,255,.12), inset -6px -8px 20px rgba(0,0,0,.5), 0 0 30px rgba(123,92,224,.4);
      animation: holoBreathe 4s ease-in-out infinite;
    }
    .holo-sphere::after {
      content: "";
      position: absolute;
      top: 8%;
      left: 15%;
      width: 55%;
      height: 35%;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(255,255,255,.35), transparent 70%);
      transform: rotate(-20deg);
      filter: blur(2px);
    }
    @keyframes holoBreathe {
      0%,100% { transform: scale(1); }
      50% { transform: scale(1.035); }
    }
    .holo-face { position: relative; z-index: 2; display: flex; gap: 14px; }
    .holo-eye {
      width: 9px;
      height: 38px;
      border-radius: 6px;
      background: linear-gradient(180deg,#fff,#cfd6e6);
      box-shadow: 0 0 10px 2px rgba(255,255,255,.6);
      transition: height .25s, border-radius .25s;
    }
    .holo-orb.listening .holo-eye { height: 14px; border-radius: 50%; }
    .holo-waveform { z-index: 2; display: none; align-items: center; gap: 5px; }
    .holo-orb.speaking .holo-face { display: none; }
    .holo-orb.speaking .holo-waveform { display: flex; }
    .holo-wave {
      width: 6px;
      border-radius: 4px;
      background: linear-gradient(180deg,#fff,#cfd6e6);
      box-shadow: 0 0 8px 1px rgba(255,255,255,.6);
      animation: holoWave .9s ease-in-out infinite;
    }
    .holo-wave:nth-child(1) { height: 14px; }
    .holo-wave:nth-child(2) { height: 26px; animation-delay: .1s; }
    .holo-wave:nth-child(3) { height: 36px; animation-delay: .2s; }
    .holo-wave:nth-child(4) { height: 22px; animation-delay: .3s; }
    .holo-wave:nth-child(5) { height: 12px; animation-delay: .4s; }
    @keyframes holoWave {
      0%,100% { transform: scaleY(.5); }
      50% { transform: scaleY(1.1); }
    }
    .holo-orb.detecting .holo-ring { animation: holoPulse 1s ease-in-out infinite; }
    .holo-orb.success .holo-ring {
      box-shadow: 0 0 0 1.5px rgba(255,255,255,.72), 0 0 44px 14px rgba(63,214,201,.72);
      animation: holoSuccess 1.4s ease-in-out infinite;
    }
    .holo-orb.success .holo-sphere {
      box-shadow: inset 0 0 25px rgba(0,0,0,.42), 0 0 48px rgba(63,214,201,.66);
    }
    .holo-orb.retry { animation: holoRetry .75s ease-in-out; }
    @keyframes holoPulse {
      0%,100% { box-shadow: 0 0 0 1.5px rgba(255,255,255,.35), 0 0 18px 3px rgba(150,150,255,.35); }
      50% { box-shadow: 0 0 0 1.5px rgba(255,255,255,.7), 0 0 34px 10px rgba(163,92,214,.6); }
    }
    @keyframes holoSuccess {
      0%,100% { transform: scale(1); }
      50% { transform: scale(1.045); }
    }
    @keyframes holoRetry {
      0%,100% { transform: rotate(0); }
      35% { transform: rotate(-5deg); }
      70% { transform: rotate(5deg); }
    }
    .holo-message {
      min-height: 48px;
      min-width: 270px;
      max-width: 420px;
      padding: 13px 20px;
      border: 1px solid rgba(255,255,255,.08);
      border-radius: 15px;
      color: #e8e6f5;
      background: rgba(255,255,255,.04);
      text-align: center;
      font-size: 13px;
      opacity: 0;
      transform: translateY(6px);
      transition: opacity .35s, transform .35s;
      backdrop-filter: blur(6px);
    }
    .holo-message.show { opacity: 1; transform: translateY(0); }
    .holo-controls {
      position: absolute;
      z-index: 3;
      right: 28px;
      bottom: 82px;
      display: flex;
      gap: 8px;
    }
    .holo-input {
      width: 235px;
      height: 38px;
      padding: 0 13px;
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 10px;
      outline: none;
      color: white;
      background: rgba(255,255,255,.05);
      font-size: 11px;
    }
    .holo-input:focus { border-color: rgba(99,211,203,.55); }
    .holo-trigger {
      height: 38px;
      padding: 0 14px;
      border: 1px solid rgba(100,219,211,.24);
      border-radius: 10px;
      color: #dffcf8;
      background: rgba(63,214,201,.13);
      font-size: 10px;
      font-weight: 600;
      cursor: pointer;
    }
    .holo-status {
      position: absolute;
      left: 29px;
      bottom: 30px;
      color: rgba(255,255,255,.34);
      font-size: 9px;
      letter-spacing: .15em;
      text-transform: uppercase;
    }
    .video-capture {
      position: absolute;
      z-index: 4;
      top: 26px;
      right: 27px;
      width: 260px;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,.13);
      border-radius: 17px;
      background: rgba(2,8,15,.6);
      box-shadow: 0 16px 38px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.07);
      backdrop-filter: blur(15px);
    }
    .video-frame {
      position: relative;
      width: 100%;
      aspect-ratio: 16/9;
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 50%,rgba(86,83,184,.18),transparent 55%),
        #030812;
    }
    .video-frame video { width: 100%; height: 100%; display: block; object-fit: cover; transform: scaleX(-1); }
    .spoken-sign-image {
      position: absolute;
      z-index: 2;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      background: #030812;
    }
    .spoken-sign-image[hidden] { display: none; }
    .spoken-sign-label {
      position: absolute;
      z-index: 3;
      right: 9px;
      bottom: 9px;
      left: 9px;
      padding: 6px 8px;
      border-radius: 7px;
      color: white;
      background: rgba(0,0,0,.58);
      font-size: 9px;
      text-align: center;
    }
    .spoken-sign-label[hidden] { display: none; }
    .video-placeholder {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      color: rgba(255,255,255,.34);
      font-size: 10px;
      letter-spacing: .08em;
      text-transform: uppercase;
    }
    .video-placeholder .icon { width: 29px; height: 29px; margin: 0 auto 8px; }
    .video-capture.ready .video-placeholder { display: none; }
    .recording-indicator {
      position: absolute;
      top: 10px;
      left: 10px;
      display: none;
      align-items: center;
      gap: 6px;
      padding: 5px 8px;
      border-radius: 99px;
      color: white;
      background: rgba(138,20,30,.72);
      font-size: 8px;
      font-weight: 600;
      letter-spacing: .08em;
    }
    .video-capture.recording .recording-indicator { display: flex; }
    .record-dot { width: 6px; height: 6px; border-radius: 50%; background: #ff7378; animation: recordBlink 1s infinite; }
    @keyframes recordBlink { 50% { opacity: .3; } }
    .record-controls { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px; }
    .record-button {
      height: 34px;
      padding: 0 13px;
      border: 1px solid rgba(255,255,255,.15);
      border-radius: 9px;
      color: white;
      background: linear-gradient(135deg,rgba(32,149,215,.75),rgba(97,70,223,.78));
      font-size: 9px;
      font-weight: 600;
      cursor: pointer;
    }
    .video-capture.recording .record-button { background: linear-gradient(135deg,#a92b39,#e45f67); }
    .record-hint { color: rgba(255,255,255,.38); font-size: 8px; text-align: right; }
    .holo-language-bar {
      position: absolute;
      z-index: 4;
      right: 26px;
      bottom: 23px;
      display: grid;
      grid-template-columns: repeat(3,1fr);
      gap: 5px;
      padding: 5px;
      border: 1px solid rgba(255,255,255,.15);
      border-radius: 15px;
      background: linear-gradient(145deg,rgba(255,255,255,.11),rgba(255,255,255,.035));
      box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 12px 28px rgba(0,0,0,.22);
      backdrop-filter: blur(18px) saturate(1.35);
    }
    .holo-language-option {
      min-width: 96px;
      height: 34px;
      padding: 0 12px;
      border: 1px solid transparent;
      border-radius: 10px;
      color: rgba(255,255,255,.52);
      background: transparent;
      font-size: 9px;
      font-weight: 600;
      cursor: pointer;
      transition: color .2s, background .2s, box-shadow .2s;
    }
    .holo-language-option:hover { color: white; background: rgba(255,255,255,.08); }
    .holo-language-option.active {
      border-color: rgba(125,225,219,.28);
      color: white;
      background: linear-gradient(145deg,rgba(65,209,199,.28),rgba(113,88,225,.32));
      box-shadow: inset 0 1px 0 rgba(255,255,255,.2), 0 5px 15px rgba(46,66,187,.2);
    }

    #weekView { display: none; }
    .ai-home-view {
      grid-row: 2 / 4;
      min-height: 0;
      display: grid;
      grid-template-columns: minmax(330px,.92fr) minmax(470px,1.25fr);
      gap: 22px;
      overflow: auto;
      padding: 2px 0 4px;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,.22) transparent;
    }
    .recognition-card {
      position: relative;
      min-height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 34px;
      border: 1px solid rgba(255,255,255,.16);
      border-radius: 27px;
      text-align: center;
      background:
        radial-gradient(circle at 50% 74%, rgba(46,122,222,.16), transparent 27%),
        linear-gradient(145deg, rgba(14,33,40,.7), rgba(17,25,33,.5));
      box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 20px 50px rgba(2,15,20,.16);
      backdrop-filter: blur(20px);
    }
    .recognition-card::before {
      content: "";
      position: absolute;
      inset: 12% 15% 7%;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(28,115,230,.12), transparent 64%);
      filter: blur(18px);
      pointer-events: none;
    }
    .recognition-card.scanning {
      border-color: rgba(83,180,255,.48);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.1), 0 0 40px rgba(46,122,222,.18);
    }
    .recognition-kicker {
      position: absolute;
      top: 24px;
      left: 26px;
      display: flex;
      align-items: center;
      gap: 8px;
      color: rgba(255,255,255,.56);
      font-size: 9px;
      font-weight: 600;
      letter-spacing: .12em;
      text-transform: uppercase;
    }
    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #51d6c8;
      box-shadow: 0 0 10px rgba(81,214,200,.8);
    }
    .recognition-card h2 {
      position: relative;
      margin: 0 0 11px;
      font-size: clamp(32px,3.4vw,49px);
      font-weight: 600;
      letter-spacing: -.05em;
    }
    .recognition-card > p {
      position: relative;
      max-width: 380px;
      margin: 0;
      color: rgba(255,255,255,.6);
      font-size: 13px;
      line-height: 1.65;
    }
    .recognize-button {
      position: relative;
      width: 92px;
      height: 92px;
      display: grid;
      place-items: center;
      margin-top: 31px;
      border: 1px solid rgba(255,255,255,.24);
      border-radius: 50%;
      color: white;
      background: linear-gradient(145deg,#1398ef,#1869ee 60%,#6c52ed);
      box-shadow: 0 15px 35px rgba(9,95,219,.28), 0 0 0 10px rgba(36,125,235,.08);
      cursor: pointer;
      transition: transform .25s, box-shadow .25s;
    }
    .recognize-button:hover { transform: scale(1.04); box-shadow: 0 18px 42px rgba(9,95,219,.38), 0 0 0 12px rgba(36,125,235,.1); }
    .recognize-button .icon { width: 35px; height: 35px; }
    .recognition-card.scanning .recognize-button { animation: recognizePulse 1.2s ease-in-out infinite; }
    @keyframes recognizePulse {
      50% { box-shadow: 0 18px 44px rgba(9,95,219,.52), 0 0 0 18px rgba(62,147,247,.06); }
    }
    .recognition-status {
      position: relative;
      min-height: 16px;
      margin-top: 17px;
      color: rgba(255,255,255,.48);
      font-size: 10px;
    }

    .sign-library-view {
      position: relative;
      grid-row: 2 / 4;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,.14);
      border-radius: 24px;
      background: linear-gradient(145deg,rgba(6,24,31,.89),rgba(10,24,38,.78));
      box-shadow: inset 0 1px 0 rgba(255,255,255,.07),0 22px 60px rgba(2,15,20,.2);
      backdrop-filter: blur(22px);
    }
    .library-header {
      display: grid;
      grid-template-columns: minmax(220px,.8fr) minmax(340px,1.2fr);
      gap: 28px;
      align-items: center;
      padding: 23px 25px 18px;
      border-bottom: 1px solid rgba(255,255,255,.09);
    }
    .library-title small {
      display: block;
      margin-bottom: 5px;
      color: #55d7cb;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: .16em;
      text-transform: uppercase;
    }
    .library-title h2 { margin: 0; font-size: 26px; font-weight: 550; letter-spacing: -.035em; }
    .library-title p { margin: 5px 0 0; color: rgba(255,255,255,.47); font-size: 10px; }
    .library-search-wrap { display: flex; gap: 8px; }
    .library-search {
      min-width: 0;
      flex: 1;
      height: 45px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 15px;
      border: 1px solid rgba(255,255,255,.14);
      border-radius: 13px;
      background: rgba(1,11,18,.36);
    }
    .library-search .icon { width: 17px; height: 17px; color: rgba(255,255,255,.42); }
    .library-search input {
      min-width: 0;
      width: 100%;
      border: 0;
      outline: 0;
      color: white;
      background: transparent;
      font-size: 12px;
    }
    .library-search input::placeholder { color: rgba(255,255,255,.32); }
    .voice-search-button,
    .library-action {
      height: 45px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 0 14px;
      border: 1px solid rgba(104,220,207,.22);
      border-radius: 13px;
      color: #e7fffb;
      background: rgba(51,177,167,.13);
      font-size: 10px;
      font-weight: 650;
      cursor: pointer;
    }
    .voice-search-button.listening { color: white; background: rgba(226,85,101,.5); animation: recognizePulse 1.2s infinite; }
    .voice-search-button .icon { width: 17px; height: 17px; }
    .library-tabs,
    .library-filters {
      display: flex;
      gap: 7px;
      overflow-x: auto;
      padding: 12px 25px 0;
      scrollbar-width: none;
    }
    .library-filters { padding-top: 8px; padding-bottom: 12px; }
    .library-tab,
    .library-filter {
      flex: 0 0 auto;
      height: 31px;
      padding: 0 12px;
      border: 1px solid rgba(255,255,255,.11);
      border-radius: 99px;
      color: rgba(255,255,255,.6);
      background: rgba(255,255,255,.045);
      font-size: 9px;
      font-weight: 600;
      cursor: pointer;
    }
    .library-tab.active,
    .library-filter.active {
      border-color: rgba(102,218,207,.35);
      color: white;
      background: rgba(54,178,168,.2);
      box-shadow: 0 0 18px rgba(44,183,171,.09);
    }
    .library-body {
      min-height: 0;
      flex: 1;
      display: grid;
      grid-template-columns: 188px minmax(0,1fr);
      overflow: hidden;
      border-top: 1px solid rgba(255,255,255,.06);
    }
    .library-sidebar {
      min-height: 0;
      overflow-y: auto;
      padding: 16px 13px 18px 17px;
      border-right: 1px solid rgba(255,255,255,.08);
      scrollbar-width: thin;
    }
    .library-sidebar h3 {
      margin: 0 7px 10px;
      color: rgba(255,255,255,.38);
      font-size: 8px;
      letter-spacing: .14em;
      text-transform: uppercase;
    }
    .category-list { display: grid; gap: 3px; }
    .category-button {
      width: 100%;
      min-height: 34px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 9px;
      border: 0;
      border-radius: 9px;
      color: rgba(255,255,255,.56);
      background: transparent;
      text-align: left;
      font-size: 9px;
      cursor: pointer;
    }
    .category-button span:last-child {
      min-width: 22px;
      padding: 3px 5px;
      border-radius: 99px;
      color: rgba(255,255,255,.38);
      background: rgba(255,255,255,.06);
      text-align: center;
      font-size: 8px;
    }
    .category-button:hover,
    .category-button.active { color: white; background: rgba(255,255,255,.08); }
    .pack-card {
      margin-top: 17px;
      padding: 13px;
      border: 1px solid rgba(79,205,191,.18);
      border-radius: 13px;
      background: linear-gradient(145deg,rgba(51,182,169,.13),rgba(82,91,194,.1));
    }
    .pack-card strong { display: block; font-size: 10px; }
    .pack-card small { display: block; margin: 5px 0 10px; color: rgba(255,255,255,.44); font-size: 8px; line-height: 1.45; }
    .pack-card button { width: 100%; height: 31px; padding: 0 7px; font-size: 8px; }
    .library-results {
      min-height: 0;
      overflow-y: auto;
      padding: 17px 20px 28px;
      scrollbar-width: thin;
    }
    .library-sidebar::-webkit-scrollbar,
    .library-results::-webkit-scrollbar,
    .detail-info::-webkit-scrollbar { width: 6px; }
    .library-sidebar::-webkit-scrollbar-track,
    .library-results::-webkit-scrollbar-track,
    .detail-info::-webkit-scrollbar-track { background: transparent; }
    .library-sidebar::-webkit-scrollbar-thumb,
    .library-results::-webkit-scrollbar-thumb,
    .detail-info::-webkit-scrollbar-thumb { border-radius: 99px; background: rgba(255,255,255,.18); }
    .library-results-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      margin-bottom: 14px;
    }
    .library-results-head strong { font-size: 13px; font-weight: 600; }
    .library-results-head span { display: block; margin-top: 3px; color: rgba(255,255,255,.4); font-size: 9px; }
    .library-attribution {
      color: rgba(255,255,255,.44);
      font-size: 8px;
      text-decoration: none;
    }
    .library-attribution:hover { color: #68d9cf; }
    .sign-grid {
      display: grid;
      grid-template-columns: repeat(4,minmax(140px,1fr));
      gap: 12px;
    }
    .sign-card {
      position: relative;
      min-width: 0;
      overflow: hidden;
      padding: 0;
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 16px;
      color: white;
      background: rgba(255,255,255,.045);
      text-align: left;
      cursor: pointer;
      transition: transform .2s,border-color .2s,background .2s;
    }
    .sign-card:hover { transform: translateY(-3px); border-color: rgba(104,218,207,.3); background: rgba(255,255,255,.075); }
    .sign-poster {
      position: relative;
      height: 104px;
      display: grid;
      place-items: center;
      overflow: hidden;
      background: linear-gradient(145deg,var(--poster-a),var(--poster-b));
    }
    .sign-poster-image {
      position: absolute;
      z-index: 0;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .sign-poster::before {
      content: "";
      position: absolute;
      width: 92px;
      height: 92px;
      border: 1px solid rgba(255,255,255,.18);
      border-radius: 50%;
      box-shadow: 0 0 35px rgba(255,255,255,.12),inset 0 0 25px rgba(255,255,255,.08);
    }
    .poster-symbol { position: relative; font-size: 30px; font-weight: 650; text-shadow: 0 6px 18px rgba(0,0,0,.2); }
    .offline-badge {
      position: absolute;
      z-index: 1;
      top: 8px;
      left: 8px;
      padding: 4px 6px;
      border-radius: 99px;
      color: rgba(255,255,255,.86);
      background: rgba(0,0,0,.22);
      font-size: 7px;
      letter-spacing: .05em;
      backdrop-filter: blur(6px);
    }
    .favorite-button {
      position: absolute;
      z-index: 2;
      top: 7px;
      right: 7px;
      width: 28px;
      height: 28px;
      display: grid;
      place-items: center;
      padding: 0;
      border: 1px solid rgba(255,255,255,.14);
      border-radius: 50%;
      color: white;
      background: rgba(0,0,0,.2);
      cursor: pointer;
      backdrop-filter: blur(7px);
    }
    .favorite-button.active { color: #ffd56a; background: rgba(88,63,15,.55); }
    .sign-card-copy { padding: 11px 12px 13px; }
    .sign-card-copy strong {
      display: block;
      overflow: hidden;
      color: rgba(255,255,255,.95);
      font-size: 11px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sign-card-copy small { display: block; margin-top: 4px; color: rgba(255,255,255,.42); font-size: 8px; }
    .difficulty-dot { display: inline-block; width: 5px; height: 5px; margin-right: 4px; border-radius: 50%; background: #62d4c7; }
    .difficulty-dot.intermediate { background: #e9bc5e; }
    .difficulty-dot.advanced { background: #e77581; }
    .library-empty {
      min-height: 260px;
      display: grid;
      place-items: center;
      text-align: center;
      color: rgba(255,255,255,.5);
    }
    .library-empty strong { display: block; margin-bottom: 6px; color: white; font-size: 16px; }
    .library-empty p { max-width: 330px; margin: 0; font-size: 10px; line-height: 1.6; }
    .alphabet-strip {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      margin-bottom: 14px;
      padding-bottom: 4px;
      scrollbar-width: none;
    }
    .alphabet-button {
      width: 29px;
      height: 29px;
      flex: 0 0 29px;
      border: 1px solid rgba(255,255,255,.11);
      border-radius: 8px;
      color: rgba(255,255,255,.66);
      background: rgba(255,255,255,.045);
      font-size: 9px;
      cursor: pointer;
    }
    .alphabet-button:hover,.alphabet-button.active { color: white; border-color: rgba(93,214,203,.36); background: rgba(55,179,168,.18); }
    .sign-detail {
      position: absolute;
      inset: 0;
      z-index: 40;
      display: grid;
      grid-template-columns: minmax(320px,.86fr) minmax(390px,1.14fr);
      overflow: hidden;
      border-radius: inherit;
      background: linear-gradient(135deg,#071821,#101c2d);
    }
    .sign-detail[hidden] { display: none; }
    .detail-visual {
      position: relative;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 22px;
      border-right: 1px solid rgba(255,255,255,.08);
      background: radial-gradient(circle at 50% 42%,rgba(60,198,185,.15),transparent 43%);
    }
    .detail-back {
      align-self: flex-start;
      height: 34px;
      padding: 0 11px;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 9px;
      color: white;
      background: rgba(255,255,255,.06);
      font-size: 9px;
      cursor: pointer;
    }
    .sign-animation-stage {
      position: relative;
      min-height: 250px;
      flex: 1;
      display: grid;
      place-items: center;
      perspective: 800px;
      border: 1px solid rgba(255,255,255,.08);
      border-radius: 19px;
      background: linear-gradient(145deg,var(--poster-a),var(--poster-b));
      overflow: hidden;
    }
    .sign-animation-stage::before {
      content: "";
      position: absolute;
      width: 250px;
      height: 250px;
      border: 1px solid rgba(255,255,255,.15);
      border-radius: 50%;
      box-shadow: 0 0 60px rgba(255,255,255,.08),inset 0 0 50px rgba(255,255,255,.05);
    }
    .detail-sign-image {
      position: relative;
      z-index: 1;
      width: min(100%, 360px);
      max-height: 330px;
      object-fit: contain;
      border-radius: 14px;
      box-shadow: 0 14px 36px rgba(0,0,0,.25);
    }
    .sign-avatar {
      position: relative;
      width: 140px;
      height: 190px;
      transform-style: preserve-3d;
    }
    .sign-avatar-head {
      position: absolute;
      top: 0;
      left: 48px;
      width: 46px;
      height: 55px;
      border-radius: 48% 48% 44% 44%;
      background: linear-gradient(145deg,#e9b08c,#aa694e);
      box-shadow: inset -8px -5px 12px rgba(67,28,18,.18);
    }
    .sign-avatar-body {
      position: absolute;
      top: 52px;
      left: 30px;
      width: 80px;
      height: 124px;
      border-radius: 38px 38px 22px 22px;
      background: linear-gradient(145deg,#edf4f8,#88aabd);
    }
    .sign-hand {
      position: absolute;
      top: 66px;
      width: 45px;
      height: 62px;
      border-radius: 45% 45% 38% 38%;
      background: linear-gradient(145deg,#efb895,#b87555);
      box-shadow: inset -6px -5px 9px rgba(78,35,22,.16);
      transform-origin: 50% 90%;
    }
    .sign-hand.left { left: 6px; animation: signHandLeft 1.8s ease-in-out infinite; }
    .sign-hand.right { right: 6px; animation: signHandRight 1.8s ease-in-out infinite; }
    .sign-animation-stage.paused .sign-hand { animation-play-state: paused; }
    .sign-animation-stage.slow .sign-hand { animation-duration: 3.6s; }
    .sign-animation-stage.frame-mode .sign-hand { animation-play-state: paused; }
    .sign-animation-stage.frame-1 .sign-hand.left { transform: translate3d(-13px,12px,20px) rotate(-28deg); }
    .sign-animation-stage.frame-1 .sign-hand.right { transform: translate3d(13px,-2px,32px) rotate(26deg); }
    .sign-animation-stage.frame-2 .sign-hand.left { transform: translate3d(9px,-24px,42px) rotate(18deg); }
    .sign-animation-stage.frame-2 .sign-hand.right { transform: translate3d(-8px,-18px,35px) rotate(-18deg); }
    .sign-animation-stage.frame-3 .sign-hand.left { transform: translate3d(20px,-3px,25px) rotate(30deg); }
    .sign-animation-stage.frame-3 .sign-hand.right { transform: translate3d(-20px,10px,25px) rotate(-30deg); }
    @keyframes signHandLeft {
      0%,100% { transform: translate3d(-12px,12px,20px) rotate(-28deg); }
      50% { transform: translate3d(10px,-25px,45px) rotate(20deg); }
    }
    @keyframes signHandRight {
      0%,100% { transform: translate3d(12px,-2px,32px) rotate(26deg); }
      50% { transform: translate3d(-10px,-20px,38px) rotate(-20deg); }
    }
    .preview-label {
      position: absolute;
      right: 12px;
      bottom: 11px;
      left: 12px;
      padding: 8px 10px;
      border-radius: 9px;
      color: rgba(255,255,255,.72);
      background: rgba(0,0,0,.2);
      text-align: center;
      font-size: 8px;
      backdrop-filter: blur(6px);
    }
    .animation-controls {
      display: grid;
      grid-template-columns: repeat(4,1fr);
      gap: 7px;
      margin-top: 10px;
    }
    .animation-controls button {
      min-height: 35px;
      padding: 0 6px;
      border: 1px solid rgba(255,255,255,.11);
      border-radius: 9px;
      color: rgba(255,255,255,.72);
      background: rgba(255,255,255,.055);
      font-size: 8px;
      cursor: pointer;
    }
    .animation-controls button.active { color: white; border-color: rgba(82,212,199,.35); background: rgba(50,178,166,.17); }
    .detail-info {
      min-height: 0;
      overflow-y: auto;
      padding: 27px 30px 34px;
      scrollbar-width: thin;
    }
    .detail-kicker { color: #58d8cc; font-size: 8px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; }
    .detail-heading {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      margin-top: 7px;
    }
    .detail-heading h2 { margin: 0; font-size: 31px; font-weight: 550; letter-spacing: -.04em; }
    .detail-heading p { margin: 5px 0 0; color: rgba(255,255,255,.48); font-size: 10px; }
    .detail-actions { display: flex; gap: 7px; }
    .detail-actions button {
      width: 35px;
      height: 35px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 10px;
      color: white;
      background: rgba(255,255,255,.055);
      cursor: pointer;
    }
    .detail-actions button.active { color: #ffd56a; }
    .detail-meta { display: flex; flex-wrap: wrap; gap: 7px; margin: 18px 0; }
    .detail-meta span {
      padding: 6px 9px;
      border: 1px solid rgba(255,255,255,.09);
      border-radius: 99px;
      color: rgba(255,255,255,.65);
      background: rgba(255,255,255,.04);
      font-size: 8px;
    }
    .detail-block { padding: 15px 0; border-top: 1px solid rgba(255,255,255,.08); }
    .detail-block h3 { margin: 0 0 7px; color: rgba(255,255,255,.42); font-size: 8px; letter-spacing: .13em; text-transform: uppercase; }
    .detail-block p { margin: 0; color: rgba(255,255,255,.76); font-size: 11px; line-height: 1.65; }
    .example-sentence {
      padding: 12px 14px;
      border-left: 2px solid #58d4c8;
      border-radius: 0 10px 10px 0;
      background: rgba(70,193,181,.08);
    }
    .verified-video-link {
      width: 100%;
      min-height: 43px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: 1px solid rgba(82,212,199,.25);
      border-radius: 11px;
      color: #e6fffc;
      background: rgba(45,174,163,.13);
      font-size: 9px;
      font-weight: 650;
      text-decoration: none;
    }
    .verified-note { margin-top: 7px !important; color: rgba(255,255,255,.38) !important; font-size: 8px !important; }
    .related-signs { display: flex; flex-wrap: wrap; gap: 7px; }
    .related-sign {
      padding: 7px 10px;
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 8px;
      color: rgba(255,255,255,.72);
      background: rgba(255,255,255,.05);
      font-size: 8px;
      cursor: pointer;
    }

    .capabilities { min-width: 0; display: flex; flex-direction: column; }
    .capabilities-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: 0 3px 15px;
    }
    .capabilities-head h2 { margin: 0; font-size: 20px; font-weight: 600; letter-spacing: -.02em; }
    .capabilities-head span { color: rgba(199,196,255,.78); font-size: 9px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
    .capability-grid {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(3,minmax(0,1fr));
      grid-template-rows: repeat(2,minmax(0,1fr));
      gap: 14px;
    }
    .capability-card {
      min-width: 0;
      min-height: 0;
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      border: 1px solid rgba(255,255,255,.13);
      border-radius: 22px;
      color: white;
      background: linear-gradient(145deg, rgba(20,39,44,.68), rgba(20,25,33,.5));
      text-align: left;
      cursor: pointer;
      transition: transform .2s, border-color .2s, background .2s;
      backdrop-filter: blur(18px);
    }
    .capability-card:hover { transform: translateY(-3px); border-color: rgba(255,255,255,.25); background: rgba(26,44,50,.72); }
    .capability-icon {
      width: 52px;
      height: 52px;
      display: grid;
      place-items: center;
      margin-bottom: 18px;
      border-radius: 15px;
      color: #111c2e;
      background: linear-gradient(145deg,#8c70ef,#8ba7ff);
      box-shadow: 0 9px 22px rgba(0,0,0,.17);
    }
    .capability-card:nth-child(2) .capability-icon { background: linear-gradient(145deg,#2caecb,#66c9f5); }
    .capability-card:nth-child(3) .capability-icon { background: linear-gradient(145deg,#4e8eea,#9bafff); }
    .capability-card:nth-child(4) .capability-icon { background: linear-gradient(145deg,#7656f4,#947aff); }
    .capability-card:nth-child(5) .capability-icon { background: linear-gradient(145deg,#b33c48,#f49b96); color: white; }
    .capability-card:nth-child(6) .capability-icon { background: linear-gradient(145deg,#0ca7a5,#32d9d0); }
    .capability-icon .icon { width: 25px; height: 25px; }
    .capability-card strong { display: block; margin-bottom: 7px; font-size: 14px; }
    .capability-card small { color: rgba(255,255,255,.5); font-size: 10px; line-height: 1.45; }

    .section-view {
      display: block;
      padding: 3px 0 18px;
      overflow-y: auto;
    }
    .section-card {
      width: min(820px,100%);
      min-height: 100%;
      margin: 0 auto;
      text-align: left;
    }
    .section-card > .icon { margin: 0 0 17px; }
    .sign-list {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 12px;
      margin-top: 24px;
    }
    .sign-entry {
      min-width: 0;
      display: grid;
      grid-template-columns: 44px minmax(0,1fr) auto;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 15px;
      color: white;
      background: rgba(255,255,255,.06);
      text-align: left;
      cursor: pointer;
      transition: background .2s, transform .2s;
    }
    .sign-entry:hover { transform: translateY(-2px); background: rgba(255,255,255,.11); }
    .sign-entry-icon {
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 13px;
      color: #dffcf8;
      background: linear-gradient(145deg,rgba(38,171,179,.72),rgba(94,91,224,.72));
      font-size: 18px;
    }
    .sign-entry strong { display: block; overflow: hidden; font-size: 12px; white-space: nowrap; text-overflow: ellipsis; }
    .sign-entry small { display: block; margin-top: 4px; color: rgba(255,255,255,.43); font-size: 9px; }
    .sign-entry em { color: rgba(255,255,255,.38); font-size: 9px; font-style: normal; }

    .sign-ai-view {
      padding: 0;
      background:
        radial-gradient(circle at 45% 42%, rgba(67,196,188,.13), transparent 30%),
        linear-gradient(145deg, rgba(3,12,22,.93), rgba(10,13,32,.88));
    }
    .holo-stage {
      display: grid;
      grid-template-columns: minmax(0,1fr) minmax(270px,330px);
      grid-template-rows: minmax(310px,1fr) auto auto;
      align-items: center;
      gap: 14px 28px;
      padding: 105px 32px 28px;
    }
    .holo-copy { top: 30px; left: 32px; }
    .holo-copy h2 { font-size: 30px; }
    .holo-orb { grid-column: 1; grid-row: 1; justify-self: center; align-self: center; }
    .video-capture {
      position: relative;
      top: auto;
      right: auto;
      grid-column: 2;
      grid-row: 1 / span 2;
      width: 100%;
      align-self: stretch;
      display: flex;
      flex-direction: column;
      border-color: rgba(111,212,203,.22);
      background: rgba(5,13,25,.84);
    }
    .video-frame { flex: 1; min-height: 210px; aspect-ratio: auto; }
    .record-controls { padding: 14px; }
    .holo-message {
      grid-column: 1;
      grid-row: 2;
      justify-self: center;
      min-width: min(100%,270px);
      margin: 0;
    }
    .holo-status {
      position: static;
      grid-column: 1;
      grid-row: 3;
      justify-self: center;
      padding-bottom: 4px;
    }
    .holo-controls {
      position: static;
      grid-column: 2;
      grid-row: 3;
      display: grid;
      grid-template-columns: minmax(0,1fr) auto auto;
      width: 100%;
    }
    .holo-input { width: auto; min-width: 0; }
    .holo-language-bar {
      position: static;
      grid-column: 2;
      grid-row: 2;
      width: 100%;
      padding: 5px;
    }
    .holo-language-option { min-width: 0; }

    .language-modal {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: grid;
      place-items: center;
      padding: 20px;
      background: rgba(1,8,12,.56);
      backdrop-filter: blur(7px);
    }
    .language-dialog {
      width: min(430px,100%);
      padding: 23px;
      border: 1px solid rgba(255,255,255,.17);
      border-radius: 22px;
      background: linear-gradient(145deg,rgba(12,35,43,.96),rgba(23,27,42,.94));
      box-shadow: 0 25px 70px rgba(0,0,0,.4);
    }
    .language-dialog header { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; }
    .language-dialog h2 { margin: 0; font-size: 21px; font-weight: 500; }
    .language-dialog p { margin: 5px 0 18px; color: rgba(255,255,255,.48); font-size: 10px; }
    .language-options { display: grid; gap: 9px; }
    .language-option {
      height: 58px;
      display: flex;
      align-items: center;
      gap: 13px;
      padding: 0 15px;
      border: 1px solid rgba(255,255,255,.11);
      border-radius: 13px;
      color: white;
      background: rgba(255,255,255,.055);
      text-align: left;
      cursor: pointer;
    }
    .language-option:hover { background: rgba(255,255,255,.11); }
    .language-flag { width: 32px; font-size: 23px; }
    .language-option strong { display: block; font-size: 12px; }
    .language-option small { display: block; margin-top: 3px; color: rgba(255,255,255,.42); font-size: 9px; }

    .toast {
      position: fixed;
      left: 50%;
      bottom: 20px;
      z-index: 10;
      padding: 9px 14px;
      border: 1px solid rgba(255,255,255,.2);
      border-radius: 99px;
      color: white;
      background: rgba(20,45,49,.8);
      backdrop-filter: blur(12px);
      font-size: 11px;
      opacity: 0;
      transform: translate(-50%,12px);
      transition: .25s;
      pointer-events: none;
    }
    .toast.show { opacity: 1; transform: translate(-50%,0); }

    @media (max-width: 900px) {
      body { overflow: auto; padding: 18px; }
      .dashboard { width: 100%; height: auto; min-height: calc(100svh - 36px); }
      .content { grid-template-rows: 72px auto 62px; }
      .workspace { grid-template-columns: 1fr 220px; }
      .hours { gap: 8px; }
      .hour strong { font-size: 21px; }
      .temperature { font-size: 58px; }
      .profile-details { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .profile-settings { width: 100%; }
      .ai-home-view { grid-template-columns: 1fr; overflow: visible; }
      .recognition-card { min-height: 500px; }
      .capability-grid { grid-template-rows: repeat(2,190px); }
      .sign-grid { grid-template-columns: repeat(3,minmax(135px,1fr)); }
      .library-header { grid-template-columns: 1fr; gap: 15px; }
      .sign-detail { grid-template-columns: minmax(290px,.78fr) minmax(350px,1.22fr); }
    }

    @media (max-width: 700px) {
      body { padding: 0; }
      .auth-screen {
        grid-template-columns: 1fr;
        align-items: end;
        overflow-y: auto;
        background-position: 38% center;
      }
      .login-brand { top: 24px; left: 24px; }
      .login-intro { align-self: start; margin: 96px 24px 42px; }
      .login-intro h1 { max-width: 430px; font-size: clamp(38px,9vw,54px); }
      .auth-card {
        min-height: auto;
        padding: 45px 24px 48px;
        border-top: 1px solid rgba(255,255,255,.12);
        border-left: 0;
        background: rgba(10,19,23,.8);
      }
      .dashboard { min-height: 100svh; grid-template-columns: 1fr; border: 0; border-radius: 0; background-position: 43% center; }
      .content { order: 1; padding: max(20px,env(safe-area-inset-top)) 18px calc(84px + env(safe-area-inset-bottom)); display: block; overflow: auto; }
      .sidebar {
        position: fixed;
        inset: auto 12px calc(12px + env(safe-area-inset-bottom));
        z-index: 20;
        height: 58px;
        padding: 0 13px;
        flex-direction: row;
        border: 1px solid rgba(255,255,255,.14);
        border-radius: 19px;
      }
      .logo { margin: 0 12px 0 0; }
      .nav { display: flex; justify-content: space-around; }
      .nav-btn { width: 45px; min-height: 56px; gap: 3px; }
      .nav-label { font-size: 8px; }
      .nav-btn.active::before { left: 50%; bottom: -8px; width: 18px; height: 3px; transform: translateX(-50%); border-radius: 3px; }
      .topbar { margin-bottom: 24px; }
      .tools .tool[data-view-target="sign-ai"] { display: none; }
      .workspace { display: block; }
      h1 { font-size: 43px; }
      .summary { margin-bottom: 26px; }
      .hours { overflow-x: auto; grid-template-columns: repeat(6,74px); padding: 0 0 12px; scrollbar-width: none; }
      .curve { height: 62px; }
      .rail { margin-top: 20px; display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; }
      .current-card { grid-column: 1/-1; }
      .city-card { min-height: 100px; grid-template-columns: 1fr; }
      .city-temp { margin-top: 8px; font-size: 23px; }
      .week { margin-top: 23px; overflow-x: auto; grid-template-columns: repeat(6,90px); padding: 0 0 8px; }
      .profile-view, .section-view { height: auto; max-height: none; margin-top: 12px; overflow: visible; }
      .profile-card { border-radius: 20px; }
      .profile-overview { grid-template-columns: 88px 1fr; gap: 13px; }
      .profile-avatar { width: 80px; height: 80px; font-size: 24px; }
      .profile-stats { gap: 4px; }
      .stat strong { font-size: 19px; }
      .stat span { font-size: 9px; }
      .highlights { gap: 12px; overflow-x: auto; }
      .post { min-height: 112px; }
      .signout {
        position: static;
        margin: 0 0 0 4px;
      }
      .settings-fields { grid-template-columns: 1fr; }
      .settings-field.full, .password-divider { grid-column: auto; }
      .sign-ai-view { margin-top: 12px; min-height: 920px; }
      .holo-stage {
        min-height: 920px;
        grid-template-columns: 1fr;
        grid-template-rows: auto 250px auto auto auto auto;
        gap: 13px;
        padding: 112px 18px 22px;
      }
      .holo-copy { top: 22px; left: 20px; }
      .video-capture { grid-column: 1; grid-row: 1; min-height: 250px; }
      .holo-orb { grid-column: 1; grid-row: 2; margin: 0; transform: scale(.82); }
      .holo-message { grid-column: 1; grid-row: 3; width: 100%; }
      .holo-status { grid-column: 1; grid-row: 4; }
      .holo-controls { grid-column: 1; grid-row: 5; grid-template-columns: minmax(0,1fr) auto auto; }
      .holo-language-bar { grid-column: 1; grid-row: 6; }
      .holo-language-option { min-width: 0; padding-inline: 5px; }
      .ai-home-view { margin-top: 12px; }
      .recognition-card { min-height: 520px; }
      .capability-grid { grid-template-columns: repeat(2,minmax(0,1fr)); grid-template-rows: repeat(3,170px); }
      .sign-list { grid-template-columns: 1fr; }
      .sign-library-view { position: relative; min-height: 760px; margin-top: 12px; overflow: visible; }
      .library-header { padding: 20px 18px 15px; }
      .library-search-wrap { flex-wrap: wrap; }
      .voice-search-button { width: 100%; }
      .library-tabs,.library-filters { padding-inline: 18px; }
      .library-body { grid-template-columns: 1fr; overflow: visible; }
      .library-sidebar { overflow: visible; border-right: 0; border-bottom: 1px solid rgba(255,255,255,.08); }
      .category-list { display: flex; overflow-x: auto; scrollbar-width: none; }
      .category-button { width: auto; flex: 0 0 auto; }
      .pack-card { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }
      .pack-card small { flex: 1; margin: 0; }
      .pack-card button { width: 100%; }
      .library-results { overflow: visible; }
      .sign-grid { grid-template-columns: repeat(2,minmax(130px,1fr)); }
      .sign-detail { position: fixed; inset: 0; z-index: 100; grid-template-columns: 1fr; overflow-y: auto; border-radius: 0; }
      .detail-visual { min-height: 520px; border-right: 0; border-bottom: 1px solid rgba(255,255,255,.08); }
      .detail-info { overflow: visible; }
    }

    @media (max-width: 470px) {
      .login-intro { margin-bottom: 34px; }
      .login-intro > p:last-child { margin-top: 14px; font-size: 13px; }
      .login-form-wrap > p { margin-bottom: 30px; }
      .login-field { margin-bottom: 23px; }
      .welcome small { font-size: 10px; }
      .tools { gap: 7px; }
      .tool, .avatar { width: 37px; height: 37px; }
      .rail { grid-template-columns: 1fr; }
      .city-card { min-height: 82px; grid-template-columns: 1fr auto; }
      .city-temp { margin-top: 0; }
      .sidebar { padding-inline: 6px; }
      .logo { display: none; }
      .nav { flex: 1; }
      .nav .nav-btn { width: 20%; }
      .signout { width: 44px; flex: 0 0 44px; }
      .profile-head { padding-inline: 14px; }
      .profile-overview { grid-template-columns: 74px 1fr; }
      .profile-avatar { width: 68px; height: 68px; font-size: 20px; border-width: 4px; }
      .stat strong { font-size: 17px; }
      .profile-actions { grid-template-columns: 1fr 1fr 36px; }
      .profile-details { grid-template-columns: 1fr; }
      .post { min-height: 96px; }
      .profile-settings { padding: 20px 16px 24px; border-radius: 20px; }
      .settings-header { align-items: flex-start; }
      .settings-heading h2 { font-size: 20px; }
      .settings-heading p { max-width: 170px; }
      .save-profile { min-width: 104px; padding-inline: 11px; }
      .photo-row { align-items: flex-start; gap: 14px; }
      .holo-copy h2 { font-size: 23px; }
      .holo-orb { transform: scale(.88); }
      .holo-controls { flex-direction: column; }
      .holo-input, .holo-trigger { width: 100%; }
      .holo-status { bottom: 174px; }
      .holo-controls { bottom: 80px; }
      .sign-ai-view, .holo-stage { min-height: 820px; }
      .recognition-card { min-height: 500px; padding-inline: 22px; }
      .recognition-card h2 { font-size: 35px; }
      .capability-card { padding: 16px; }
      .capability-icon { width: 47px; height: 47px; }
      .library-search-wrap { flex-wrap: wrap; }
      .voice-search-button { width: 100%; }
      .library-title h2 { font-size: 23px; }
      .library-results { padding-inline: 12px; }
      .sign-grid { grid-template-columns: 1fr; gap: 9px; }
      .sign-poster { height: 94px; }
      .pack-card { align-items: flex-start; flex-wrap: wrap; }
      .pack-card small { flex-basis: 100%; }
      .detail-visual { min-height: 480px; padding: 15px; }
      .detail-info { padding: 23px 18px 110px; }
      .animation-controls { grid-template-columns: repeat(2,1fr); }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition: none !important; }
    }

    @media (display-mode: standalone) {
      .auth-screen { padding-top: env(safe-area-inset-top); }
      .toast { bottom: calc(20px + env(safe-area-inset-bottom)); }
    }
  </style>
</head>
<body>
  <div id="launchScreen" class="launch-screen" aria-label="Launching SignSpeak AI">
    <div class="launch-content">
      <img id="launchLogo" class="launch-logo" alt="SignSpeak AI">
      <div class="launch-loader" aria-hidden="true"></div>
    </div>
  </div>
  <section id="authScreen" class="auth-screen" aria-label="Login">
    <div class="login-brand"><span class="login-brand-mark"><img id="authLogo" alt=""></span>SignSpeak AI</div>
    <section class="login-intro">
      <p class="login-kicker">Intelligent sign communication</p>
      <h1>Communication Without Barriers.</h1>
      <p>Understand every gesture, every voice, and every moment with one intelligent AI assistant.</p>
    </section>
    <section class="auth-card">
      <div class="login-form-wrap">
        <h2 id="loginTitle">Welcome back</h2>
        <p id="loginCopy">Sign in to continue to your account.</p>
        <form id="loginForm" class="login-form" novalidate>
          <label id="signupNameField" class="login-field view-hidden">
            <span>Full name</span>
            <input id="signupName" class="login-input" autocomplete="name" placeholder="Calfin Danang">
          </label>
          <label class="login-field">
            <span>Email address</span>
            <input id="loginEmail" class="login-input" type="email" autocomplete="email" placeholder="you@example.com">
          </label>
          <label id="loginPasswordField" class="login-field">
            <span>Password</span>
            <input id="loginPassword" class="login-input" type="password" autocomplete="current-password" placeholder="At least 6 characters">
          </label>
          <label id="confirmPasswordField" class="login-field view-hidden">
            <span>Confirm password</span>
            <input id="confirmPassword" class="login-input" type="password" autocomplete="new-password" placeholder="Repeat your password">
          </label>
          <div id="loginMeta" class="login-meta">
            <label class="login-remember"><input id="loginRemember" type="checkbox">Remember me</label>
            <button id="forgotLogin" class="forgot-login" type="button">Forgot password?</button>
          </div>
          <p id="loginStatus" class="login-status" role="alert"></p>
          <div class="login-actions">
            <button id="authSubmit" class="signin-button" type="submit">Sign in</button>
            <button id="authModeButton" class="create-login" type="button">Create account</button>
          </div>
        </form>
      </div>
    </section>
  </section>

  <svg width="0" height="0" aria-hidden="true" style="position:absolute">
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></symbol>
    <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></symbol>
    <symbol id="i-chart" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M7 15v-4m5 4V8m5 7v-2"/></symbol>
    <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M3 10h14M10 3c2 2 3 4.3 3 7s-1 5-3 7c-2-2-3-4.3-3-7s1-5 3-7m5 7 6 6m-1-5v5h-5"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 17h.01m4 0h.01"/></symbol>
    <symbol id="i-settings" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63 1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9 1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"/></symbol>
    <symbol id="i-logout" viewBox="0 0 24 24"><path d="M10 5H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h4m4-4 3-3-3-3m3 3H7"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-13a7 7 0 1 0-14 0c0 6.8 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5" fill="white"/></symbol>
    <symbol id="i-wind" viewBox="0 0 24 24"><path d="M3 8h11c3 0 3-4 0-4-1 0-2 .5-2.5 1.5M3 12h16c3 0 3 4 0 4-1 0-2-.5-2.5-1.5M3 16h8"/></symbol>
    <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3S6.5 9.4 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.4 12 3 12 3Z"/></symbol>
    <symbol id="i-cloud" viewBox="0 0 24 24"><path d="M6 18h11a4 4 0 0 0 .4-8 6 6 0 0 0-11.5 1.7A3.2 3.2 0 0 0 6 18Z"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>
    <symbol id="i-bookmark" viewBox="0 0 24 24"><path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4Z"/></symbol>
    <symbol id="i-sparkles" viewBox="0 0 24 24"><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2Zm6 10 .8 2.2L21 16l-2.2.8L18 19l-.8-2.2L15 16l2.2-.8ZM6 14l.9 2.1L9 17l-2.1.9L6 20l-.9-2.1L3 17l2.1-.9Z"/></symbol>
    <symbol id="i-history" viewBox="0 0 24 24"><path d="M4 5v5h5M5.5 18A9 9 0 1 0 4 10"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></symbol>
    <symbol id="i-back" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></symbol>
    <symbol id="i-add-user" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M18 8v6m-3-3h6"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="4"/><path d="m10 8 5 4-5 4Z"/></symbol>
    <symbol id="i-repeat" viewBox="0 0 24 24"><path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/></symbol>
    <symbol id="i-camera" viewBox="0 0 24 24"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="m17 10 4-3v10l-4-3Z"/></symbol>
    <symbol id="i-mic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></symbol>
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4Z"/><path d="M8 9h8m-8 3h5"/></symbol>
    <symbol id="i-alert" viewBox="0 0 24 24"><path d="m12 3 10 18H2Z"/><path d="M12 9v5m0 3h.01"/></symbol>
    <symbol id="i-language" viewBox="0 0 24 24"><path d="M4 5h9M8.5 3v2m-2 0c.6 4 3 6.5 6.5 8M11 5c-.7 4-3 7-7 9m10-2 4 9m3 0-4-9m-1.5 6h5"/></symbol>
    <symbol id="i-learn" viewBox="0 0 24 24"><path d="M3 5.5A4.5 4.5 0 0 1 7.5 4H11v16H7.5A4.5 4.5 0 0 0 3 21.5ZM21 5.5A4.5 4.5 0 0 0 16.5 4H13v16h3.5a4.5 4.5 0 0 1 4.5 1.5Z"/><path d="M7 8h2m-2 3h2m6-3h2m-2 3h2"/></symbol>
  </svg>

  <main class="dashboard">
    <aside class="sidebar" aria-label="Primary navigation">
      <button class="logo" data-view-target="home" aria-label="SignSpeak AI home">
        <img src="__LOGO_DATA_URL__" alt="">
      </button>
      <nav class="nav">
        <button class="nav-btn active" data-view="home" aria-label="Home"><span class="grid-icon"><i></i><i></i><i></i><i></i></span><span class="nav-label">Home</span></button>
        <button class="nav-btn" data-view="library" aria-label="Sign library"><svg class="icon"><use href="#i-learn"/></svg><span class="nav-label">Library</span></button>
        <button class="nav-btn" data-view="sign-ai" aria-label="Sign AI"><svg class="icon"><use href="#i-sparkles"/></svg><span class="nav-label">Sign AI</span></button>
        <button class="nav-btn" data-view="history" aria-label="History"><svg class="icon"><use href="#i-history"/></svg><span class="nav-label">History</span></button>
        <button class="nav-btn" data-view="profile" aria-label="Profile"><svg class="icon"><use href="#i-user"/></svg><span class="nav-label">Profile</span></button>
      </nav>
      <button class="nav-btn signout" data-signout aria-label="Sign out"><svg class="icon"><use href="#i-logout"/></svg><span class="nav-label">Sign out</span></button>
    </aside>

    <section class="content">
      <header class="topbar">
        <div class="welcome"><small>SignSpeak AI</small><strong>Good morning, Calfin</strong></div>
        <div class="tools">
          <button id="installApp" class="tool" type="button" aria-label="Install SignSpeak app" title="Install app" hidden>↓</button>
          <button class="tool" data-view-target="sign-ai" aria-label="Open Sign AI">＋</button>
          <div class="avatar" aria-label="Calfin Danang">CD</div>
        </div>
      </header>

      <section id="homeView" class="ai-home-view" aria-label="SignSpeak AI home">
        <article id="recognitionCard" class="recognition-card">
          <div class="recognition-kicker"><i class="live-dot"></i>SignSpeak AI ready</div>
          <h2 id="recognitionTitle">Communication Without Barriers.</h2>
          <p>Understand every gesture, every voice, and every moment with one intelligent AI assistant.</p>
          <button id="recognizeButton" class="recognize-button" type="button" aria-label="Start sign recognition">
            <svg class="icon"><use href="#i-camera"/></svg>
          </button>
          <span id="recognitionStatus" class="recognition-status">Camera is ready</span>
        </article>

        <section class="capabilities" aria-labelledby="capabilitiesTitle">
          <header class="capabilities-head">
            <h2 id="capabilitiesTitle">Capabilities</h2>
            <span>5 available</span>
          </header>
          <div class="capability-grid">
            <button class="capability-card" data-capability="Sign to Speech or text">
              <span class="capability-icon"><svg class="icon"><use href="#i-sparkles"/></svg></span>
              <span><strong>Sign to Speech or text</strong><small>Translate hand signs into spoken words or text</small></span>
            </button>
            <button class="capability-card" data-capability="speech or text to sign">
              <span class="capability-icon"><svg class="icon"><use href="#i-mic"/></svg></span>
              <span><strong>speech or text to sign</strong><small>Find matching signs from spoken words or typed text</small></span>
            </button>
            <button class="capability-card" data-capability="Sign Learning">
              <span class="capability-icon"><svg class="icon"><use href="#i-learn"/></svg></span>
              <span><strong>Sign Learning</strong><small>Practice signs with guided lessons</small></span>
            </button>
            <button class="capability-card" data-capability="Emergency">
              <span class="capability-icon"><svg class="icon"><use href="#i-alert"/></svg></span>
              <span><strong>Emergency</strong><small>Fast access to critical assistance</small></span>
            </button>
            <button class="capability-card" data-capability="Language">
              <span class="capability-icon"><svg class="icon"><use href="#i-language"/></svg></span>
              <span><strong>Language</strong><small>Global sign language support</small></span>
            </button>
          </div>
        </section>
      </section>

      <div id="legacyWeatherHome" class="workspace view-hidden" aria-hidden="true">
        <section class="weather" aria-labelledby="forecast-title">
          <p class="eyebrow">Weather Forecast</p>
          <h1 id="forecast-title">Storm<br>with Heavy Rain</h1>
          <p class="summary">Partly cloudy with occasional snow showers. High around 50°F.<br>Wind from the east 11 to 21 mph. Snow chance is 40%, with<br>rainfall expected to be less than an inch.</p>

          <div class="hours" aria-label="Hourly temperatures">
            <div class="hour"><strong>11°</strong><svg class="icon"><use href="#i-cloud"/></svg></div>
            <div class="hour"><strong>13°</strong><svg class="icon"><use href="#i-cloud"/></svg></div>
            <div class="hour"><strong>14°</strong><svg class="icon"><use href="#i-cloud"/></svg></div>
            <div class="hour active"><strong>10°</strong><svg class="icon"><use href="#i-cloud"/></svg></div>
            <div class="hour"><strong>19°</strong><svg class="icon"><use href="#i-sun"/></svg></div>
            <div class="hour"><strong>12°</strong><svg class="icon"><use href="#i-cloud"/></svg></div>
          </div>

          <svg class="curve" viewBox="0 0 660 80" preserveAspectRatio="none" aria-hidden="true">
            <path class="line" d="M0 61 C60 58 58 31 128 46 S220 32 278 27 S362 67 420 49 S492 15 548 28 S605 56 660 35"/>
            <line class="guide" x1="420" y1="18" x2="420" y2="80"/>
            <circle class="glow" cx="420" cy="49" r="3.5"/>
          </svg>
        </section>

        <aside class="rail" aria-label="Saved locations">
          <article class="current-card">
            <div class="place"><svg class="icon"><use href="#i-pin"/></svg><span id="currentCity">Central Jakarta</span></div>
            <div class="temperature" id="currentTemp">10°C</div>
            <div class="metrics">
              <span class="metric"><svg class="icon"><use href="#i-wind"/></svg>19 mph</span>
              <span class="metric"><svg class="icon"><use href="#i-drop"/></svg>40%</span>
              <span class="metric"><svg class="icon"><use href="#i-wind"/></svg>15km/h</span>
            </div>
          </article>

          <button class="city-card" data-city="North Jakarta" data-temp="12°C">
            <span><small class="country">Indonesia</small><span class="city">North Jakarta</span><small class="condition">Mostly Sunny</small></span>
            <span class="city-temp">12°<svg class="icon"><use href="#i-cloud"/></svg></span>
          </button>
          <button class="city-card" data-city="Bandung" data-temp="10°C">
            <span><small class="country">Indonesia</small><span class="city">Bandung</span><small class="condition">Cloudy</small></span>
            <span class="city-temp">10°<svg class="icon"><use href="#i-cloud"/></svg></span>
          </button>
          <button class="city-card" data-city="South Jakarta" data-temp="14°C">
            <span><small class="country">Indonesia</small><span class="city">South Jakarta</span><small class="condition">Sunny</small></span>
            <span class="city-temp">14°<svg class="icon"><use href="#i-cloud"/></svg></span>
          </button>
        </aside>
      </div>

      <footer id="weekView" class="week" aria-label="Daily forecast">
        <span>Sunday</span><span>Monday</span><span>Tuesday</span><span class="selected">Wednesday</span><span>Thursday</span><span>Friday</span>
      </footer>

      <section id="profileView" class="profile-view view-hidden" aria-label="Profile information">
        <form id="profileForm" class="profile-settings" novalidate>
          <header class="settings-header">
            <div class="settings-heading">
              <svg class="icon"><use href="#i-user"/></svg>
              <div><h2>Profile information</h2><p>View and update your profile information</p></div>
            </div>
            <button class="save-profile" type="submit">Save changes</button>
          </header>

          <section class="photo-section">
            <span class="settings-label">Profile picture</span>
            <div class="photo-row">
              <div id="photoPreview" class="photo-preview" role="img" aria-label="Profile picture">CD</div>
              <div class="photo-controls">
                <label class="secondary-btn" for="profileUpload">Upload</label>
                <input id="profileUpload" class="file-input" type="file" accept="image/jpeg,image/png,image/gif">
                <button id="removePhoto" class="secondary-btn outline" type="button">Remove</button>
                <p class="photo-note">JPG, GIF or PNG. 1MB maximum.</p>
              </div>
            </div>
          </section>

          <div class="settings-fields">
            <label class="settings-field">
              <span>Name</span>
              <input id="profileName" class="settings-input" autocomplete="name" value="Calfin Danang">
              <small class="field-help">This name appears on your profile and communications.</small>
            </label>
            <label class="settings-field">
              <span>Username</span>
              <input id="profileUsername" class="settings-input" autocomplete="username" value="calfindanang">
              <small class="field-help">Your unique public profile name.</small>
            </label>
            <label class="settings-field full">
              <span>Email address</span>
              <input id="profileEmail" class="settings-input" type="email" autocomplete="email" value="calfin.danang@example.com">
              <small class="field-help">Used to sign in and receive important product updates.</small>
            </label>
            <label class="settings-field">
              <span>Phone number</span>
              <input id="profilePhone" class="settings-input" type="tel" autocomplete="tel" value="+62 812 3456 7890">
              <small class="field-help">Used only for account recovery and alerts.</small>
            </label>
            <label class="settings-field">
              <span>Location</span>
              <input id="profileLocation" class="settings-input" autocomplete="address-level2" value="Jakarta, Indonesia">
              <small class="field-help">Helps personalize local weather information.</small>
            </label>

            <div class="password-divider">Change password</div>
            <label class="settings-field">
              <span>Current password</span>
              <input id="currentPassword" class="settings-input" type="password" autocomplete="current-password" placeholder="Current password">
              <small class="field-help">Confirm your password before setting a new one.</small>
            </label>
            <label class="settings-field">
              <span>New password</span>
              <input id="newPassword" class="settings-input" type="password" autocomplete="new-password" placeholder="New password">
              <small class="field-help">Use 8+ characters with an uppercase letter and number.</small>
            </label>
          </div>
          <p id="profileStatus" class="form-status" role="status"></p>
        </form>
      </section>

      <section id="legacyProfileView" class="profile-view view-hidden" aria-hidden="true">
        <article class="profile-card">
          <div class="profile-head">
            <header class="profile-titlebar">
              <button class="plain-btn" data-view-target="home" aria-label="Back to home"><svg class="icon"><use href="#i-back"/></svg></button>
              <strong>calfindanang</strong>
              <button class="plain-btn" data-action="Profile menu" aria-label="Profile menu">•••</button>
            </header>

            <div class="profile-overview">
              <div class="profile-avatar" aria-label="Calfin Danang">CD</div>
              <div class="profile-stats">
                <div class="stat"><strong>43</strong><span>posts</span></div>
                <div class="stat"><strong>730</strong><span>followers</span></div>
                <div class="stat"><strong>26</strong><span>following</span></div>
              </div>
            </div>

            <p class="profile-bio"><strong>Calfin Danang</strong>Weather, travel and the stories behind every changing sky.<br>Start exploring — your first forecast is free.</p>
            <div class="mutuals"><span class="mini-face">AM</span><span class="mini-face">JD</span><span class="mini-face">SK</span><span>Followed by alexm, jared and 8 others</span></div>

            <div class="profile-actions">
              <button class="profile-action" data-action="Edit profile">Edit profile</button>
              <button class="profile-action" data-action="Share profile">Share profile</button>
              <button class="profile-action" data-action="Account settings" aria-label="Account settings"><svg class="icon" style="margin:auto"><use href="#i-settings"/></svg></button>
            </div>

            <section class="details-panel" aria-label="Account details">
              <div class="details-heading"><strong>Account details</strong><button class="edit-profile" data-action="Edit details">Update details</button></div>
              <div class="profile-details">
                <div class="detail"><small>Full name</small><span>Calfin Danang</span></div>
                <div class="detail"><small>Username</small><span>@calfindanang</span></div>
                <div class="detail"><small>Email</small><span>calfin.danang@example.com</span></div>
                <div class="detail"><small>Phone</small><span>+62 812 3456 7890</span></div>
                <div class="detail"><small>Location</small><span>Jakarta, Indonesia</span></div>
                <div class="detail"><small>Date of birth</small><span>12 March 1998</span></div>
                <div class="detail"><small>Member since</small><span>March 2024</span></div>
                <div class="detail"><small>Preferences</small><span>Severe weather alerts</span></div>
              </div>
            </section>

            <div class="highlights" aria-label="Story highlights">
              <div class="highlight"><div class="highlight-ring">⚡</div>Storms</div>
              <div class="highlight"><div class="highlight-ring">☀</div>Forecasts</div>
              <div class="highlight"><div class="highlight-ring">⌁</div>Travel</div>
            </div>
          </div>

          <div class="profile-tabs">
            <button class="profile-tab active" aria-label="Posts"><span class="grid-icon"><i></i><i></i><i></i><i></i></span></button>
            <button class="profile-tab" aria-label="Videos"><svg class="icon"><use href="#i-play"/></svg></button>
            <button class="profile-tab" aria-label="Reposts"><svg class="icon"><use href="#i-repeat"/></svg></button>
            <button class="profile-tab" aria-label="Tagged"><svg class="icon"><use href="#i-user"/></svg></button>
          </div>
          <div class="post-grid">
            <article class="post"><span>Storm tracking</span></article>
            <article class="post"><span>Before the rain</span></article>
            <article class="post"><span>Lightning watch</span></article>
            <article class="post"><span>Weekly outlook</span></article>
            <article class="post"><span>Field notes</span></article>
            <article class="post"><span>Weather stories</span></article>
          </div>
        </article>
      </section>

      <section id="signLibraryView" class="sign-library-view view-hidden" aria-label="Indian Sign Language library">
        <header class="library-header">
          <div class="library-title">
            <small>Indian Sign Language · ISL</small>
            <h2>Sign Language Library</h2>
            <p>Learn, practice, save, and revisit essential signs.</p>
          </div>
          <div class="library-search-wrap">
            <label class="library-search">
              <svg class="icon"><use href="#i-search"/></svg>
              <input id="signSearch" type="search" autocomplete="off" placeholder="Search by sign, keyword, category, or letter" aria-label="Search sign library">
            </label>
            <button id="voiceSignSearch" class="voice-search-button" type="button">
              <svg class="icon"><use href="#i-mic"/></svg>
              <span>Voice search</span>
            </button>
          </div>
        </header>

        <div class="library-tabs" role="tablist" aria-label="Library sections">
          <button class="library-tab active" data-library-tab="all" type="button">Explore</button>
          <button class="library-tab" data-library-tab="Alphabet" type="button">A–Z Alphabet</button>
          <button class="library-tab" data-library-tab="Numbers" type="button">Numbers 0–100</button>
          <button class="library-tab" data-library-tab="Emergency" type="button">Emergency signs</button>
        </div>
        <div id="libraryFilters" class="library-filters" aria-label="Sign filters">
          <button class="library-filter active" data-library-filter="all" type="button">All signs</button>
          <button class="library-filter" data-library-filter="Beginner" type="button">Beginner</button>
          <button class="library-filter" data-library-filter="Intermediate" type="button">Intermediate</button>
          <button class="library-filter" data-library-filter="Advanced" type="button">Advanced</button>
          <button class="library-filter" data-library-filter="recent" type="button">Recently used</button>
          <button class="library-filter" data-library-filter="favorites" type="button">Favorites</button>
          <button class="library-filter" data-library-filter="most-used" type="button">Most used</button>
          <button class="library-filter" data-library-filter="offline" type="button">Offline available</button>
        </div>

        <div class="library-body">
          <aside class="library-sidebar">
            <h3>Categories</h3>
            <div id="signCategoryList" class="category-list"></div>
            <div class="pack-card">
              <strong>Offline ISL pack</strong>
              <small>Save all procedural previews and dictionary metadata on this device.</small>
              <button id="downloadSignPack" class="library-action" type="button">Download pack</button>
            </div>
          </aside>

          <div class="library-results">
            <div class="library-results-head">
              <div>
                <strong id="libraryResultTitle">Explore ISL signs</strong>
                <span id="libraryResultCount">Loading dictionary…</span>
              </div>
              <a class="library-attribution" href="https://islrtc.nic.in/isl-dictionary/" target="_blank" rel="noopener">ISLRTC source ↗</a>
            </div>
            <div id="alphabetStrip" class="alphabet-strip" hidden></div>
            <div id="signGrid" class="sign-grid"></div>
            <div id="libraryEmpty" class="library-empty" hidden>
              <div>
                <strong>No exact sign found</strong>
                <p id="librarySuggestion">Try a similar word, another category, or the closest suggested match.</p>
              </div>
            </div>
          </div>
        </div>

        <article id="signDetail" class="sign-detail" aria-label="Sign details" hidden>
          <section class="detail-visual">
            <button id="closeSignDetail" class="detail-back" type="button">← Back to library</button>
            <div id="signAnimationStage" class="sign-animation-stage">
              <img id="signOfficialVisual" class="detail-sign-image" alt="" referrerpolicy="no-referrer">
              <span class="preview-label">Official ISLRTC hand-sign image</span>
            </div>
            <div class="animation-controls" aria-label="Animation controls">
              <button id="playSignAnimation" type="button">Play / Pause</button>
              <button id="replaySignAnimation" type="button">Replay</button>
              <button id="slowSignAnimation" type="button">Slow motion</button>
              <button id="frameSignAnimation" type="button">Frame view</button>
            </div>
          </section>
          <section class="detail-info">
            <span id="detailSignId" class="detail-kicker">ISL</span>
            <div class="detail-heading">
              <div>
                <h2 id="detailSignName">Sign</h2>
                <p id="detailSignMeaning">Meaning</p>
              </div>
              <div class="detail-actions">
                <button id="pronounceSign" type="button" title="Voice pronunciation" aria-label="Voice pronunciation">♪</button>
                <button id="favoriteDetailSign" type="button" title="Favorite" aria-label="Favorite">♡</button>
                <button id="shareSign" type="button" title="Share sign" aria-label="Share sign">↗</button>
              </div>
            </div>
            <div id="detailMeta" class="detail-meta"></div>
            <div class="detail-block">
              <h3>Description</h3>
              <p id="detailDescription"></p>
            </div>
            <div class="detail-block">
              <h3>Example sentence</h3>
              <p id="detailExample" class="example-sentence"></p>
            </div>
            <div class="detail-block">
              <h3>Verified video demonstration</h3>
              <a id="verifiedSignVideo" class="verified-video-link" href="#" target="_blank" rel="noopener">Open official ISLRTC demonstration ↗</a>
              <p class="verified-note">Authentic sign motion is provided by the Government of India ISL dictionary. Regional variations may exist.</p>
            </div>
            <div class="detail-block">
              <h3>Related signs</h3>
              <div id="relatedSigns" class="related-signs"></div>
            </div>
          </section>
        </article>
      </section>

      <section id="signAiView" class="sign-ai-view view-hidden" aria-label="Sign AI hologram">
        <div class="holo-copy">
          <small>Live interpreter</small>
          <h2>Sign AI Hologram</h2>
          <p>Translate signs into natural language in real time.</p>
        </div>
        <div class="holo-stage">
          <i class="holo-particle" style="top:22%;left:38%"></i>
          <i class="holo-particle p2" style="top:60%;left:66%"></i>
          <i class="holo-particle p3" style="top:70%;left:33%"></i>
          <i class="holo-particle p4" style="top:28%;left:63%"></i>

          <section id="videoCapture" class="video-capture" aria-label="Sign video recorder">
            <div class="video-frame">
              <video id="signVideo" muted playsinline autoplay></video>
              <img id="spokenSignImage" class="spoken-sign-image" alt="" hidden referrerpolicy="no-referrer">
              <span id="spokenSignLabel" class="spoken-sign-label" hidden></span>
              <div class="video-placeholder"><span><svg class="icon"><use href="#i-camera"/></svg>Camera preview</span></div>
              <span class="recording-indicator"><i class="record-dot"></i><span id="recordTimer">00:00</span></span>
            </div>
            <div class="record-controls">
              <button id="recordButton" class="record-button" type="button">Start recording</button>
              <span id="recordHint" class="record-hint">Record a sign to translate</span>
            </div>
          </section>

          <div id="holoOrb" class="holo-orb" role="img" aria-label="Animated Sign AI hologram">
            <div class="holo-halo"></div>
            <div class="holo-ring"></div>
            <div class="holo-sphere">
              <div class="holo-face"><i class="holo-eye"></i><i class="holo-eye"></i></div>
              <div class="holo-waveform">
                <i class="holo-wave"></i><i class="holo-wave"></i><i class="holo-wave"></i><i class="holo-wave"></i><i class="holo-wave"></i>
              </div>
            </div>
          </div>

          <div id="holoMessage" class="holo-message show" aria-live="polite">Welcome! I'm ready to help you communicate.</div>
          <span id="holoStatus" class="holo-status">Ready</span>
          <form id="holoForm" class="holo-controls">
            <input id="holoInput" class="holo-input" placeholder="Optional: type a sign meaning" aria-label="Translation preview text">
            <button id="speechToSignButton" class="holo-trigger" type="button">Speak</button>
            <button class="holo-trigger" type="submit">Run translation</button>
          </form>
          <div class="holo-language-bar" role="group" aria-label="Sign language">
            <button class="holo-language-option active" data-language="Indian Sign Language" type="button">INDIA Sign</button>
            <button class="holo-language-option" data-language="American Sign Language" type="button">America Sign</button>
            <button class="holo-language-option" data-language="Japanese Sign Language" type="button">Japan Sign</button>
          </div>
        </div>
      </section>

      <section id="sectionView" class="section-view view-hidden" aria-live="polite">
        <article class="section-card">
          <svg id="sectionIcon" class="icon"><use href="#i-bookmark"/></svg>
          <h2 id="sectionTitle">Saved</h2>
          <p id="sectionCopy">Your saved forecasts and locations will appear here.</p>
          <div id="sectionItems" class="sign-list"></div>
        </article>
      </section>
    </section>
  </main>
  <div id="languageModal" class="language-modal view-hidden" role="dialog" aria-modal="true" aria-labelledby="languageTitle">
    <section class="language-dialog">
      <header>
        <div><h2 id="languageTitle">Choose sign language</h2><p>Select the sign language Sign AI should recognize.</p></div>
        <button id="closeLanguage" class="plain-btn" type="button" aria-label="Close">×</button>
      </header>
      <div class="language-options">
        <button class="language-option" data-language="Indian Sign Language"><span class="language-flag">🇮🇳</span><span><strong>India Sign</strong><small>Indian Sign Language · ISL</small></span></button>
        <button class="language-option" data-language="American Sign Language"><span class="language-flag">🇺🇸</span><span><strong>America Sign</strong><small>American Sign Language · ASL</small></span></button>
        <button class="language-option" data-language="Japanese Sign Language"><span class="language-flag">🇯🇵</span><span><strong>Japan Sign</strong><small>Japanese Sign Language · JSL</small></span></button>
      </div>
    </section>
  </div>
  <div id="toast" class="toast" role="status"></div>

  <script type="module">
    let initializeApp, getAnalytics, isAnalyticsSupported, logEvent;
    let browserLocalPersistence, browserSessionPersistence, createUserWithEmailAndPassword;
    let EmailAuthProvider, getAuth, onAuthStateChanged, reauthenticateWithCredential;
    let sendPasswordResetEmail, setPersistence, signInWithEmailAndPassword, signOut;
    let updateEmail, updatePassword, updateProfile;
    let addDoc, collection, doc, getDoc, getDocs, getFirestore, limit, orderBy, query, serverTimestamp, setDoc;
    let getAI, getGenerativeModel, GoogleAIBackend;
    let firebaseAvailable = false;

    try {
      const [appSdk, analyticsSdk, authSdk, firestoreSdk, aiSdk] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js"),
        import("https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js"),
        import("https://www.gstatic.com/firebasejs/12.16.0/firebase-ai.js")
      ]);
      ({ initializeApp } = appSdk);
      ({ getAnalytics, isSupported: isAnalyticsSupported, logEvent } = analyticsSdk);
      ({
        browserLocalPersistence,
        browserSessionPersistence,
        createUserWithEmailAndPassword,
        EmailAuthProvider,
        getAuth,
        onAuthStateChanged,
        reauthenticateWithCredential,
        sendPasswordResetEmail,
        setPersistence,
        signInWithEmailAndPassword,
        signOut,
        updateEmail,
        updatePassword,
        updateProfile
      } = authSdk);
      ({ addDoc, collection, doc, getDoc, getDocs, getFirestore, limit, orderBy, query, serverTimestamp, setDoc } = firestoreSdk);
      ({ getAI, getGenerativeModel, GoogleAIBackend } = aiSdk);
      firebaseAvailable = true;
    } catch (error) {
      console.info("SignSpeak is offline. The ISL library remains available.");
      onAuthStateChanged = (_auth, callback) => {
        queueMicrotask(() => callback(null));
        return () => {};
      };
    }

    const firebaseConfig = {
      apiKey: "AIzaSyDZY4JeaLvepPlV4Ww6lW7sGhGTuGtWcKU",
      authDomain: "pdd-7847d.firebaseapp.com",
      projectId: "pdd-7847d",
      storageBucket: "pdd-7847d.firebasestorage.app",
      messagingSenderId: "679552468110",
      appId: "1:679552468110:web:77e6b2dc59f013a6f1b5df",
      measurementId: "G-MVXVHFLGPE"
    };

    const firebaseApp = firebaseAvailable ? initializeApp(firebaseConfig) : null;
    const auth = firebaseAvailable ? getAuth(firebaseApp) : null;
    const db = firebaseAvailable ? getFirestore(firebaseApp) : null;
    const ai = firebaseAvailable ? getAI(firebaseApp, { backend: new GoogleAIBackend() }) : null;
    const signRecognitionModel = firebaseAvailable
      ? getGenerativeModel(ai, { model: "gemini-3.6-flash" })
      : {
          async generateContent() {
            const error = new Error("Sign recognition is unavailable offline.");
            error.code = "offline";
            throw error;
          }
        };
    const ISL_SIGNS = __SIGN_LIBRARY_DATA__;
    let analytics = null;
    if (firebaseAvailable) {
      isAnalyticsSupported()
        .then((supported) => {
          if (supported) analytics = getAnalytics(firebaseApp);
        })
        .catch(() => {});
    }

    (() => {
      const toast = document.getElementById("toast");
      let timer;
      const launchScreen = document.getElementById("launchScreen");
      const logoSource = document.querySelector(".logo img").src;
      document.getElementById("launchLogo").src = logoSource;
      document.getElementById("authLogo").src = logoSource;
      const authScreen = document.getElementById("authScreen");
      const finishLaunch = () => launchScreen.classList.add("hide");
      const launchTimer = setTimeout(finishLaunch, 1900);
      launchScreen.addEventListener("click", () => {
        clearTimeout(launchTimer);
        finishLaunch();
      });

      function notify(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove("show"), 1700);
      }

      const installButton = document.getElementById("installApp");
      let deferredInstallPrompt = null;

      window.addEventListener("beforeinstallprompt", (event) => {
        event.preventDefault();
        deferredInstallPrompt = event;
        installButton.hidden = false;
      });

      installButton.addEventListener("click", async () => {
        if (!deferredInstallPrompt) {
          notify("Use your browser menu to install SignSpeak");
          return;
        }
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        installButton.hidden = true;
      });

      window.addEventListener("appinstalled", () => {
        deferredInstallPrompt = null;
        installButton.hidden = true;
        if (analytics) logEvent(analytics, "app_installed");
        notify("SignSpeak installed");
      });

      if ("serviceWorker" in navigator && window.isSecureContext) {
        window.addEventListener("load", () => {
          navigator.serviceWorker.register("/service-worker.js").catch(() => {});
        });
      }

      const sectionContent = {
        saved: {
          title: "Saved Signs",
          copy: "Practice or translate the signs you have saved.",
          icon: "#i-bookmark",
          items: []
        },
        history: {
          title: "Sign History",
          copy: "Review signs that were recently recognized or translated.",
          icon: "#i-history",
          items: []
        }
      };

      function renderUserSection(view) {
        const section = sectionContent[view];
        if (!section) return;
        if (view === "history") {
          const historyEntries = (window.RecognitionHistory && window.RecognitionHistory.entries) || [];
          const container = document.getElementById("sectionItems");
          if (!historyEntries.length) {
            container.innerHTML = '<p class="empty-state">No recognized signs yet. Use Sign AI to add an entry.</p>';
            return;
          }
          container.innerHTML = historyEntries.map((entry) =>
            '<article class="sign-entry"><span class="sign-entry-icon">✦</span><span><strong>' +
              SignLibrary.safe(entry.text) + '</strong><small>' +
              new Date(entry.createdAt).toLocaleString() + '</small></span><em>Recognized</em></article>'
          ).join("");
          return;
        }
        const ids = view === "saved" ? Array.from(SignLibrary.favorites) : SignLibrary.recent;
        const items = ids.map((id) => SignLibrary.byId.get(id)).filter(Boolean);
        const container = document.getElementById("sectionItems");
        if (!items.length) {
          container.innerHTML = '<p class="empty-state">' + (view === "saved"
            ? "No saved signs yet. Tap the heart on a sign to save it."
            : "No sign history yet. Open a sign from the library to begin.") + '</p>';
          return;
        }
        container.innerHTML = items.map((sign, index) =>
          '<button class="sign-entry" data-library-sign="' + SignLibrary.safe(sign.id) + '">' +
            '<span class="sign-entry-icon">' + SignLibrary.safe(sign.imagePreview.symbol) + '</span>' +
            '<span><strong>' + SignLibrary.safe(sign.name) + '</strong><small>' +
              SignLibrary.safe(sign.language + " · " + sign.category) + '</small></span>' +
            '<em>' + (view === "saved" ? "Saved" : index === 0 ? "Most recent" : "Viewed") + '</em>' +
          '</button>'
        ).join("");
      }

      function showView(view) {
        document.getElementById("homeView").classList.toggle("view-hidden", view !== "home");
        document.getElementById("weekView").classList.toggle("view-hidden", view !== "home");
        document.getElementById("profileView").classList.toggle("view-hidden", view !== "profile");
        document.getElementById("signLibraryView").classList.toggle("view-hidden", view !== "library");
        document.getElementById("signAiView").classList.toggle("view-hidden", view !== "sign-ai");
        document.getElementById("sectionView").classList.toggle("view-hidden", !sectionContent[view]);
        document.querySelector(".dashboard").classList.toggle("sign-ai-active", view === "sign-ai" || view === "library");
        document.querySelectorAll(".nav-btn").forEach((item) => {
          item.classList.toggle("active", item.dataset.view === view);
        });

        if (sectionContent[view]) {
          document.getElementById("sectionTitle").textContent = sectionContent[view].title;
          document.getElementById("sectionCopy").textContent = sectionContent[view].copy;
          document.querySelector("#sectionIcon use").setAttribute("href", sectionContent[view].icon);
          renderUserSection(view);
        }
        if (view === "sign-ai") {
          setTimeout(() => Hologram.welcome(), 350);
        }
        if (view === "library") SignLibrary.init();
      }

      document.querySelectorAll(".nav-btn[data-view]").forEach((button) => {
        button.addEventListener("click", () => showView(button.dataset.view));
      });

      document.querySelectorAll("[data-view-target]").forEach((button) => {
        button.addEventListener("click", () => showView(button.dataset.viewTarget));
      });

      document.querySelector("[data-signout]").addEventListener("click", async () => {
        try {
          if (analytics) logEvent(analytics, "logout");
          try {
            await SignLibrary.flushState();
          } catch (error) {
            notify(firebaseErrorMessage(error));
          }
          await signOut(auth);
          showView("home");
          setAuthMode("login");
        } catch (error) {
          notify(firebaseErrorMessage(error));
        }
      });

      const rememberedLogin = localStorage.getItem("signspeak-login-email");
      if (rememberedLogin) {
        document.getElementById("loginEmail").value = rememberedLogin;
        document.getElementById("loginRemember").checked = true;
      }

      let authMode = "login";
      const authTitle = document.getElementById("loginTitle");
      const authCopy = document.getElementById("loginCopy");
      const authSubmit = document.getElementById("authSubmit");
      const authModeButton = document.getElementById("authModeButton");
      const loginStatus = document.getElementById("loginStatus");
      const loginPassword = document.getElementById("loginPassword");
      const confirmPassword = document.getElementById("confirmPassword");

      function firebaseErrorMessage(error) {
        const messages = {
          "auth/email-already-in-use": "An account already uses this email address.",
          "auth/invalid-credential": "The email or password is incorrect.",
          "auth/invalid-email": "Enter a valid email address.",
          "auth/missing-password": "Enter your password.",
          "auth/network-request-failed": "Network error. Check your connection and try again.",
          "auth/operation-not-allowed": "Email/password sign-in is not enabled for this Firebase project.",
          "auth/invalid-continue-uri": "The password-reset return URL is not valid. Please contact support.",
          "auth/unauthorized-continue-uri": "This app domain is not authorized for password-reset links. Please contact support.",
          "auth/requires-recent-login": "Please sign out, sign in again, and retry this change.",
          "auth/too-many-requests": "Too many attempts. Please wait and try again.",
          "auth/user-disabled": "This account has been disabled.",
          "auth/user-not-found": "No account was found for this email.",
          "auth/weak-password": "Use a stronger password with at least 8 characters.",
          "firestore/permission-denied": "Your database rules did not allow this change.",
          "firestore/unavailable": "Firestore is temporarily unavailable. Your changes are saved on this device.",
        };
        return messages[error && error.code] || "Something went wrong. Please try again.";
      }

      function setAuthBusy(busy) {
        authSubmit.disabled = busy;
        authModeButton.disabled = busy;
        authSubmit.textContent = busy
          ? "Please wait..."
          : authMode === "signup"
            ? "Create account"
            : authMode === "reset"
              ? "Send reset link"
              : "Sign in";
      }

      function setAuthMode(mode) {
        authMode = mode;
        const isSignup = mode === "signup";
        const isReset = mode === "reset";
        authTitle.textContent = isSignup ? "Create your account" : isReset ? "Reset your password" : "Welcome back";
        authCopy.textContent = isSignup
          ? "Create your SignSpeak AI account to start translating."
          : isReset
            ? "Enter your email and we will send a secure reset link."
            : "Sign in to continue to your account.";
        document.getElementById("signupNameField").classList.toggle("view-hidden", !isSignup);
        document.getElementById("loginPasswordField").classList.toggle("view-hidden", isReset);
        document.getElementById("confirmPasswordField").classList.toggle("view-hidden", !isSignup);
        document.getElementById("loginMeta").classList.toggle("view-hidden", isSignup || isReset);
        authSubmit.textContent = isSignup ? "Create account" : isReset ? "Send reset link" : "Sign in";
        authModeButton.textContent = isSignup || isReset ? "Back to sign in" : "Create account";
        loginPassword.autocomplete = isSignup ? "new-password" : "current-password";
        loginPassword.value = "";
        confirmPassword.value = "";
        loginStatus.textContent = "";
        loginStatus.style.color = "";
      }

      function applyUserToInterface(user, profile = {}) {
        const name = profile.name || user.displayName || "SignSpeak User";
        const email = user.email || "";
        if (document.getElementById("loginRemember").checked) {
          localStorage.setItem("signspeak-login-email", email);
        } else {
          localStorage.removeItem("signspeak-login-email");
        }
        const firstName = name.trim().split(/\s+/)[0];
        const initials = name.trim().split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
        document.querySelector(".welcome small").textContent = "SignSpeak AI";
        document.querySelector(".welcome strong").textContent = "Good morning, " + firstName;
        document.querySelector(".avatar").textContent = initials || "SS";
        document.querySelector(".avatar").setAttribute("aria-label", name);
        document.getElementById("profileName").value = name;
        document.getElementById("profileEmail").value = email;
        document.getElementById("profileUsername").value = profile.username || "";
        document.getElementById("profilePhone").value = profile.phone || "";
        document.getElementById("profileLocation").value = profile.location || "";
        const photoURL = profile.photoURL || user.photoURL;
        const photoPreviewElement = document.getElementById("photoPreview");
        if (photoURL) {
          photoPreviewElement.style.backgroundImage = "url('" + photoURL.replace(/'/g, "%27") + "')";
          photoPreviewElement.textContent = "";
        } else {
          photoPreviewElement.style.backgroundImage = "";
          photoPreviewElement.textContent = initials || "SS";
        }
        authScreen.classList.add("view-hidden");
        setAuthMode("login");
      }

      async function loadUserProfile(user) {
        const userRef = doc(db, "users", user.uid);
        const snapshot = await getDoc(userRef);
        if (snapshot.exists()) return snapshot.data();
        const profile = {
          name: user.displayName || "SignSpeak User",
          email: user.email || "",
          username: "",
          phone: "",
          location: "",
          photoURL: user.photoURL || "",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };
        // Use merge:true so any existing fields from the Android app
        // (e.g. library, recognitionHistory) are preserved.
        await setDoc(userRef, profile, { merge: true });
        return profile;
      }

      onAuthStateChanged(auth, async (user) => {
        if (!user) {
          SignLibrary.disconnectUser();
          window.RecognitionHistory && window.RecognitionHistory.disconnectUser();
          if (new URLSearchParams(location.search).get("view") === "library") {
            authScreen.classList.add("view-hidden");
            showView("library");
            return;
          }
          authScreen.classList.remove("view-hidden");
          return;
        }
        try {
          const profile = await loadUserProfile(user);
          applyUserToInterface(user, profile);
          SignLibrary.connectUser(user.uid, profile.library);
          window.RecognitionHistory && window.RecognitionHistory.connectUser(user.uid).catch((error) => notify(firebaseErrorMessage(error)));
        } catch (error) {
          applyUserToInterface(user);
          SignLibrary.connectUser(user.uid);
          window.RecognitionHistory && window.RecognitionHistory.connectUser(user.uid).catch((historyError) => notify(firebaseErrorMessage(historyError)));
          notify(firebaseErrorMessage(error));
        }
      });

      document.getElementById("loginForm").addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!firebaseAvailable) {
          loginStatus.style.color = "#f5c3bd";
          loginStatus.textContent = "Firebase could not be reached. Check your connection and reload the app.";
          return;
        }
        const email = document.getElementById("loginEmail").value.trim();
        const password = loginPassword.value;
        loginStatus.style.color = "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          loginStatus.textContent = "Enter a valid email address.";
          document.getElementById("loginEmail").focus();
          return;
        }

        if (authMode !== "reset" && password.length < 8) {
          loginStatus.textContent = "Password must contain at least 8 characters.";
          loginPassword.focus();
          return;
        }

        let name = "";
        if (authMode === "signup") {
          name = document.getElementById("signupName").value.trim();
          if (name.length < 2) {
            loginStatus.textContent = "Enter your full name.";
            document.getElementById("signupName").focus();
            return;
          }
          if (confirmPassword.value !== password) {
            loginStatus.textContent = "Passwords do not match.";
            confirmPassword.focus();
            return;
          }
        }

        setAuthBusy(true);
        try {
          if (authMode === "reset") {
            // Use Firebase's hosted action handler. Supplying a custom return URL
            // makes delivery depend on that domain being manually authorized.
            await sendPasswordResetEmail(auth, email);
            loginStatus.style.color = "#cde8df";
            loginStatus.textContent = "If an account matches this email, reset instructions have been sent. Check your inbox and spam folder.";
            if (analytics) logEvent(analytics, "password_reset_requested");
            return;
          }

          const persistence = document.getElementById("loginRemember").checked
            ? browserLocalPersistence
            : browserSessionPersistence;
          await setPersistence(auth, persistence);

          if (authMode === "signup") {
            const credential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(credential.user, { displayName: name });
            await setDoc(doc(db, "users", credential.user.uid), {
              name,
              email,
              username: "",
              phone: "",
              location: "",
              photoURL: "",
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp()
            }, { merge: true });
            applyUserToInterface(credential.user, { name, email });
            SignLibrary.connectUser(credential.user.uid);
            if (analytics) logEvent(analytics, "sign_up", { method: "password" });
            notify("Account created");
          } else {
            const credential = await signInWithEmailAndPassword(auth, email, password);
            const profile = await loadUserProfile(credential.user);
            applyUserToInterface(credential.user, profile);
            SignLibrary.connectUser(credential.user.uid, profile.library);
            if (analytics) logEvent(analytics, "login", { method: "password" });
            notify("Signed in");
          }
        } catch (error) {
          loginStatus.style.color = "#f5c3bd";
          loginStatus.textContent = firebaseErrorMessage(error);
        } finally {
          setAuthBusy(false);
        }
      });

      document.getElementById("forgotLogin").addEventListener("click", () => {
        setAuthMode("reset");
        document.getElementById("loginEmail").focus();
      });

      authModeButton.addEventListener("click", () => {
        setAuthMode(authMode === "login" ? "signup" : "login");
        if (authMode === "signup") {
          document.getElementById("signupName").focus();
        } else {
          document.getElementById("loginEmail").focus();
        }
      });

      document.querySelectorAll("[data-action]").forEach((button) => {
        button.addEventListener("click", () => notify(button.dataset.action + " opened"));
      });

      document.getElementById("recognizeButton").addEventListener("click", () => {
        const card = document.getElementById("recognitionCard");
        const status = document.getElementById("recognitionStatus");
        card.classList.add("scanning");
        status.textContent = "Starting camera and Sign AI...";
        showView("sign-ai");
        if (!mediaStream) startRecording();
        setTimeout(() => {
          card.classList.remove("scanning");
          status.textContent = "Camera is ready";
        }, 900);
      });

      document.querySelectorAll("[data-capability]").forEach((button) => {
        button.addEventListener("click", () => {
          if (button.dataset.capability === "speech or text to sign") {
            showView("sign-ai");
            startSpeechToSign();
            return;
          }
          if (button.dataset.capability === "Sign Learning") {
            showView("library");
            return;
          }
          if (button.dataset.capability === "Emergency") {
            showView("library");
            SignLibrary.setTab("Emergency");
            return;
          }
          if (button.dataset.capability === "Language") {
            document.getElementById("languageModal").classList.remove("view-hidden");
            return;
          }
          notify(button.dataset.capability + " selected");
          if (button.dataset.capability === "Sign to Speech or text") {
            setTimeout(() => showView("sign-ai"), 350);
          }
        });
      });

      document.getElementById("closeLanguage").addEventListener("click", () => {
        document.getElementById("languageModal").classList.add("view-hidden");
      });
      document.getElementById("languageModal").addEventListener("click", (event) => {
        if (event.target.id === "languageModal") event.currentTarget.classList.add("view-hidden");
      });
      document.querySelectorAll("[data-language]").forEach((button) => {
        button.addEventListener("click", () => {
          const language = button.dataset.language;
          document.querySelectorAll(".holo-language-option").forEach((item) => {
            item.classList.toggle("active", item.dataset.language === language);
          });
          document.querySelector('[data-capability="Language"] small').textContent = language;
          document.getElementById("languageModal").classList.add("view-hidden");
          notify(language + " selected");
        });
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") document.getElementById("languageModal").classList.add("view-hidden");
      });

      document.getElementById("sectionItems").addEventListener("click", (event) => {
        const libraryEntry = event.target.closest("[data-library-sign]");
        if (libraryEntry) {
          showView("library");
          SignLibrary.openSign(libraryEntry.dataset.librarySign);
          return;
        }
        const entry = event.target.closest("[data-sign-phrase]");
        if (!entry) return;
        document.getElementById("holoInput").value = entry.dataset.signPhrase;
        showView("sign-ai");
      });

      const SignLibrary = {
        initialized: false,
        query: "",
        tab: "all",
        filter: "all",
        category: "all",
        letter: "all",
        currentSign: null,
        currentFrame: 0,
        favorites: new Set(),
        recent: [],
        usage: {},
        userId: null,
        syncTimer: null,
        byId: new Map(ISL_SIGNS.map((sign) => [sign.id, sign])),
        safe(value) {
          const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
          return String(value).replace(/[&<>"']/g, (character) => map[character]);
        },
        sanitizeState(state = {}) {
          const validIds = new Set(this.byId.keys());
          const favorites = Array.isArray(state.favorites)
            ? state.favorites.filter((id) => validIds.has(id)).slice(0, 250)
            : [];
          const recent = Array.isArray(state.recent)
            ? state.recent.filter((id, index, values) => validIds.has(id) && values.indexOf(id) === index).slice(0, 30)
            : [];
          const usage = {};
          if (state.usage && typeof state.usage === "object") {
            Object.entries(state.usage).forEach(([id, count]) => {
              if (validIds.has(id) && Number.isFinite(Number(count))) usage[id] = Math.max(0, Math.floor(Number(count)));
            });
          }
          return { favorites, recent, usage };
        },
        localKey(userId = this.userId) {
          return userId ? "signspeak-isl-state-" + userId : "signspeak-isl-state-guest";
        },
        loadState(state) {
          try {
            let source = state;
            if (!source) source = JSON.parse(localStorage.getItem(this.localKey()) || "null");
            if (!source && this.userId) {
              source = {
                favorites: JSON.parse(localStorage.getItem("signspeak-isl-favorites") || "[]"),
                recent: JSON.parse(localStorage.getItem("signspeak-isl-recent") || "[]"),
                usage: JSON.parse(localStorage.getItem("signspeak-isl-usage") || "{}")
              };
            }
            const clean = this.sanitizeState(source || {});
            this.favorites = new Set(clean.favorites);
            this.recent = clean.recent;
            this.usage = clean.usage;
          } catch (error) {
            this.favorites = new Set();
            this.recent = [];
            this.usage = {};
          }
        },
        stateData() {
          return {
            favorites: Array.from(this.favorites),
            recent: this.recent,
            usage: this.usage
          };
        },
        saveState() {
          const state = this.stateData();
          try {
            localStorage.setItem(this.localKey(), JSON.stringify(state));
          } catch (error) {}
          if (!this.userId || !firebaseAvailable || !auth.currentUser || auth.currentUser.uid !== this.userId) return;
          clearTimeout(this.syncTimer);
          this.syncTimer = setTimeout(() => {
            this.syncTimer = null;
            this.syncState().catch((error) => notify(firebaseErrorMessage(error)));
          }, 250);
        },
        async syncState() {
          if (!this.userId || !firebaseAvailable || !auth.currentUser || auth.currentUser.uid !== this.userId) return;
          const userId = this.userId;
          const state = this.stateData();
          await setDoc(doc(db, "users", userId), {
            library: { ...state, updatedAt: serverTimestamp() },
            updatedAt: serverTimestamp()
          }, { merge: true });
        },
        async flushState() {
          if (!this.syncTimer) return;
          clearTimeout(this.syncTimer);
          this.syncTimer = null;
          await this.syncState();
        },
        connectUser(userId, cloudState) {
          clearTimeout(this.syncTimer);
          this.userId = userId;
          this.loadState(cloudState);
          if (!cloudState) this.saveState();
          if (this.initialized) this.render();
        },
        disconnectUser() {
          clearTimeout(this.syncTimer);
          this.userId = null;
          this.loadState();
          if (this.initialized) this.render();
        },
        init() {
          if (!this.initialized) {
            this.initialized = true;
            if (!this.userId) this.loadState();
            this.renderCategories();
            this.renderAlphabet();
            this.bind();
            const hashMatch = location.hash.match(/^#sign=(.+)$/);
            if (hashMatch && this.byId.has(decodeURIComponent(hashMatch[1]))) {
              setTimeout(() => this.openSign(decodeURIComponent(hashMatch[1])), 50);
            }
          }
          this.render();
        },
        bind() {
          const search = document.getElementById("signSearch");
          search.addEventListener("input", () => {
            this.query = search.value.trim();
            this.render();
          });
          search.addEventListener("keydown", (event) => {
            if (event.key !== "Enter") return;
            const matches = this.filteredSigns();
            if (matches.length === 1) this.openSign(matches[0].id);
          });

          document.querySelectorAll("[data-library-tab]").forEach((button) => {
            button.addEventListener("click", () => this.setTab(button.dataset.libraryTab));
          });
          document.querySelectorAll("[data-library-filter]").forEach((button) => {
            button.addEventListener("click", () => {
              this.filter = button.dataset.libraryFilter;
              document.querySelectorAll("[data-library-filter]").forEach((item) => {
                item.classList.toggle("active", item === button);
              });
              this.render();
            });
          });
          document.getElementById("signCategoryList").addEventListener("click", (event) => {
            const button = event.target.closest("[data-sign-category]");
            if (!button) return;
            this.category = button.dataset.signCategory;
            document.querySelectorAll("[data-sign-category]").forEach((item) => {
              item.classList.toggle("active", item === button);
            });
            this.render();
          });
          document.getElementById("alphabetStrip").addEventListener("click", (event) => {
            const button = event.target.closest("[data-letter]");
            if (!button) return;
            this.letter = button.dataset.letter;
            document.querySelectorAll("[data-letter]").forEach((item) => {
              item.classList.toggle("active", item === button);
            });
            this.render();
          });
          document.getElementById("signGrid").addEventListener("click", (event) => {
            const favorite = event.target.closest("[data-favorite-id]");
            if (favorite) {
              event.stopPropagation();
              this.toggleFavorite(favorite.dataset.favoriteId);
              return;
            }
            const card = event.target.closest("[data-sign-id]");
            if (card) this.openSign(card.dataset.signId);
          });
          document.getElementById("relatedSigns").addEventListener("click", (event) => {
            const related = event.target.closest("[data-related-id]");
            if (related) this.openSign(related.dataset.relatedId);
          });
          document.getElementById("closeSignDetail").addEventListener("click", () => this.closeDetail());
          document.getElementById("favoriteDetailSign").addEventListener("click", () => {
            if (this.currentSign) this.toggleFavorite(this.currentSign.id);
          });
          document.getElementById("pronounceSign").addEventListener("click", () => {
            if (this.currentSign) this.pronounce(this.currentSign.voicePronunciation);
          });
          document.getElementById("shareSign").addEventListener("click", () => this.shareCurrent());
          document.getElementById("playSignAnimation").addEventListener("click", () => {
            const stage = document.getElementById("signAnimationStage");
            stage.classList.remove("frame-mode","frame-1","frame-2","frame-3");
            stage.classList.toggle("paused");
          });
          document.getElementById("replaySignAnimation").addEventListener("click", () => {
            const stage = document.getElementById("signAnimationStage");
            stage.classList.remove("paused","frame-mode","frame-1","frame-2","frame-3");
            const visual = document.getElementById("signOfficialVisual");
            visual.style.display = "none";
            requestAnimationFrame(() => {
              visual.style.display = "";
            });
          });
          document.getElementById("slowSignAnimation").addEventListener("click", (event) => {
            document.getElementById("signAnimationStage").classList.toggle("slow");
            event.currentTarget.classList.toggle("active");
          });
          document.getElementById("frameSignAnimation").addEventListener("click", (event) => {
            const stage = document.getElementById("signAnimationStage");
            stage.classList.add("frame-mode");
            stage.classList.remove("paused","frame-1","frame-2","frame-3");
            this.currentFrame = this.currentFrame % 3 + 1;
            stage.classList.add("frame-" + this.currentFrame);
            event.currentTarget.classList.add("active");
            event.currentTarget.textContent = "Frame " + this.currentFrame + " / 3";
          });
          document.getElementById("voiceSignSearch").addEventListener("click", () => this.startVoiceSearch());
          document.getElementById("downloadSignPack").addEventListener("click", () => this.downloadPack());
          window.addEventListener("hashchange", () => {
            const match = location.hash.match(/^#sign=(.+)$/);
            if (match && this.byId.has(decodeURIComponent(match[1]))) {
              this.openSign(decodeURIComponent(match[1]), false);
            }
          });
        },
        setTab(tab) {
          this.init();
          this.tab = tab;
          this.category = "all";
          this.letter = "all";
          document.querySelectorAll("[data-library-tab]").forEach((button) => {
            button.classList.toggle("active", button.dataset.libraryTab === tab);
          });
          document.querySelectorAll("[data-sign-category]").forEach((button) => {
            button.classList.toggle("active", button.dataset.signCategory === "all");
          });
          this.render();
        },
        renderCategories() {
          const counts = ISL_SIGNS.reduce((result, sign) => {
            result[sign.category] = (result[sign.category] || 0) + 1;
            return result;
          }, {});
          const categories = Object.keys(counts).sort((a,b) => a.localeCompare(b));
          document.getElementById("signCategoryList").innerHTML =
            '<button class="category-button active" data-sign-category="all"><span>All categories</span><span>' +
              ISL_SIGNS.length +
            '</span></button>' +
            categories.map((category) =>
              '<button class="category-button" data-sign-category="' + this.safe(category) + '">' +
                '<span>' + this.safe(category) + '</span><span>' + counts[category] + '</span>' +
              '</button>'
            ).join("");
        },
        renderAlphabet() {
          document.getElementById("alphabetStrip").innerHTML =
            '<button class="alphabet-button active" data-letter="all">All</button>' +
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) =>
              '<button class="alphabet-button" data-letter="' + letter + '">' + letter + '</button>'
            ).join("");
        },
        filteredSigns() {
          let signs = ISL_SIGNS.slice();
          if (this.tab === "Emergency") {
            const emergencySigns = new Set([
              "Help", "Fire", "Police", "Hospital", "Doctor", "Medicine",
              "Accident", "Danger", "Call Family", "Water", "Food"
            ]);
            signs = signs.filter((sign) => emergencySigns.has(sign.name));
          } else if (this.tab !== "all") {
            signs = signs.filter((sign) => sign.category === this.tab);
          }
          if (this.category !== "all") signs = signs.filter((sign) => sign.category === this.category);
          if (this.letter !== "all") {
            signs = signs.filter((sign) => sign.name === "Letter " + this.letter);
          }

          if (this.filter === "Beginner" || this.filter === "Intermediate" || this.filter === "Advanced") {
            signs = signs.filter((sign) => sign.difficulty === this.filter);
          } else if (this.filter === "recent") {
            const recentOrder = new Map(this.recent.map((id,index) => [id,index]));
            signs = signs.filter((sign) => recentOrder.has(sign.id))
              .sort((a,b) => recentOrder.get(a.id) - recentOrder.get(b.id));
          } else if (this.filter === "favorites") {
            signs = signs.filter((sign) => this.favorites.has(sign.id));
          } else if (this.filter === "most-used") {
            signs.sort((a,b) => (this.usage[b.id] || 0) - (this.usage[a.id] || 0));
          } else if (this.filter === "offline") {
            signs = signs.filter((sign) => sign.offlineAvailable);
          }

          const query = this.query.toLowerCase();
          if (query) {
            signs = signs.filter((sign) => {
              const searchable = [
                sign.name,
                sign.category,
                sign.meaning,
                sign.language,
                sign.signId,
                ...sign.keywords
              ].join(" ").toLowerCase();
              return searchable.includes(query);
            }).sort((a,b) => {
              const aStarts = a.name.toLowerCase().startsWith(query) ? 0 : 1;
              const bStarts = b.name.toLowerCase().startsWith(query) ? 0 : 1;
              return aStarts - bStarts || a.name.localeCompare(b.name);
            });
          }
          return signs;
        },
        closestSigns(query) {
          const needle = query.toLowerCase();
          if (!needle) return [];
          const distance = (left,right) => {
            const row = Array.from({ length: right.length + 1 }, (_,index) => index);
            for (let i = 1; i <= left.length; i += 1) {
              let diagonal = row[0];
              row[0] = i;
              for (let j = 1; j <= right.length; j += 1) {
                const previous = row[j];
                row[j] = Math.min(
                  row[j] + 1,
                  row[j - 1] + 1,
                  diagonal + (left[i - 1] === right[j - 1] ? 0 : 1)
                );
                diagonal = previous;
              }
            }
            return row[right.length];
          };
          return ISL_SIGNS.slice()
            .sort((a,b) => distance(needle,a.name.toLowerCase()) - distance(needle,b.name.toLowerCase()))
            .slice(0,3);
        },
        render() {
          if (!this.initialized) return;
          const signs = this.filteredSigns();
          const grid = document.getElementById("signGrid");
          const empty = document.getElementById("libraryEmpty");
          const alphabet = document.getElementById("alphabetStrip");
          alphabet.hidden = this.tab !== "Alphabet" && this.category !== "Alphabet";

          const title = this.query
            ? 'Results for “' + this.query + '”'
            : this.tab !== "all"
              ? this.tab
              : this.category !== "all"
                ? this.category
                : "Explore ISL signs";
          document.getElementById("libraryResultTitle").textContent = title;
          document.getElementById("libraryResultCount").textContent =
            signs.length + (signs.length === 1 ? " sign" : " signs") + " · Indian Sign Language";

          if (!signs.length) {
            grid.innerHTML = "";
            empty.hidden = false;
            const closest = this.closestSigns(this.query);
            document.getElementById("librarySuggestion").innerHTML = closest.length
              ? "Closest matches: " + closest.map((sign) =>
                  '<button class="related-sign" data-empty-sign="' + sign.id + '">' + this.safe(sign.name) + '</button>'
                ).join(" ")
              : "Try another category or clear the active filters.";
            empty.querySelectorAll("[data-empty-sign]").forEach((button) => {
              button.addEventListener("click", () => this.openSign(button.dataset.emptySign));
            });
            return;
          }

          empty.hidden = true;
          grid.innerHTML = signs.map((sign) => {
            const colors = sign.imagePreview.colors;
            const favorite = this.favorites.has(sign.id);
            return '<article class="sign-card" data-sign-id="' + sign.id + '">' +
              '<button class="favorite-button' + (favorite ? " active" : "") + '" data-favorite-id="' + sign.id +
                '" type="button" aria-label="' + (favorite ? "Remove from favorites" : "Add to favorites") + '">' +
                (favorite ? "♥" : "♡") +
              '</button>' +
              '<div class="sign-poster" style="--poster-a:' + colors[0] + ';--poster-b:' + colors[1] + '">' +
                '<span class="offline-badge">ISLRTC</span>' +
                '<img class="sign-poster-image" src="' + this.safe(sign.imagePreview.url) +
                  '" alt="Official ISL hand sign for ' + this.safe(sign.name) + '" loading="lazy">' +
              '</div>' +
              '<div class="sign-card-copy">' +
                '<strong>' + this.safe(sign.name) + '</strong>' +
                '<small><i class="difficulty-dot ' + sign.difficulty.toLowerCase() + '"></i>' +
                  this.safe(sign.difficulty) + ' · ' + this.safe(sign.category) +
                '</small>' +
              '</div>' +
            '</article>';
          }).join("");
        },
        toggleFavorite(id) {
          if (this.favorites.has(id)) this.favorites.delete(id);
          else this.favorites.add(id);
          this.saveState();
          if (this.currentSign && this.currentSign.id === id) {
            const button = document.getElementById("favoriteDetailSign");
            const active = this.favorites.has(id);
            button.classList.toggle("active", active);
            button.textContent = active ? "♥" : "♡";
          }
          this.render();
          notify(this.favorites.has(id) ? "Sign saved to favorites" : "Sign removed from favorites");
        },
        openSign(id, updateHash = true) {
          const sign = this.byId.get(id);
          if (!sign) return;
          this.currentSign = sign;
          this.currentFrame = 0;
          this.usage[id] = (this.usage[id] || 0) + 1;
          this.recent = [id, ...this.recent.filter((item) => item !== id)].slice(0,30);
          this.saveState();

          const colors = sign.imagePreview.colors;
          const stage = document.getElementById("signAnimationStage");
          stage.style.setProperty("--poster-a", colors[0]);
          stage.style.setProperty("--poster-b", colors[1]);
          stage.className = "sign-animation-stage";
          const officialVisual = document.getElementById("signOfficialVisual");
          officialVisual.src = sign.imagePreview.url;
          officialVisual.alt = "Official ISL hand sign for " + sign.name;
          stage.querySelectorAll(".sign-hand").forEach((hand) => {
            hand.style.animationDuration = sign.animation3d.durationMs + "ms";
          });
          document.getElementById("frameSignAnimation").classList.remove("active");
          document.getElementById("frameSignAnimation").textContent = "Frame view";
          document.getElementById("slowSignAnimation").classList.remove("active");
          document.getElementById("detailSignId").textContent = sign.signId + " · " + sign.language;
          document.getElementById("detailSignName").textContent = sign.name;
          document.getElementById("detailSignMeaning").textContent = sign.meaning;
          document.getElementById("detailDescription").textContent = sign.description;
          document.getElementById("detailExample").textContent = sign.exampleSentence;
          document.getElementById("detailMeta").innerHTML =
            "<span>" + this.safe(sign.category) + "</span>" +
            "<span>" + this.safe(sign.difficulty) + "</span>" +
            "<span>Official hand-sign image</span>" +
            "<span>Open video for motion</span>";
          document.getElementById("verifiedSignVideo").href = sign.videoDemonstration.url;
          document.getElementById("relatedSigns").innerHTML = sign.relatedSignIds.map((relatedId) => {
            const related = this.byId.get(relatedId);
            return related
              ? '<button class="related-sign" data-related-id="' + related.id + '">' + this.safe(related.name) + '</button>'
              : "";
          }).join("");
          const favoriteButton = document.getElementById("favoriteDetailSign");
          favoriteButton.classList.toggle("active", this.favorites.has(id));
          favoriteButton.textContent = this.favorites.has(id) ? "♥" : "♡";
          document.getElementById("signDetail").hidden = false;
          if (updateHash) history.replaceState(null,"","#sign=" + encodeURIComponent(id));
          this.render();
        },
        closeDetail() {
          document.getElementById("signDetail").hidden = true;
          this.currentSign = null;
          if (location.hash.startsWith("#sign=")) history.replaceState(null,"",location.pathname + location.search);
        },
        pronounce(text) {
          if (!("speechSynthesis" in window)) {
            notify("Voice pronunciation is not supported in this browser");
            return;
          }
          speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.rate = .88;
          utterance.pitch = 1;
          speechSynthesis.speak(utterance);
        },
        async shareCurrent() {
          if (!this.currentSign) return;
          const url = location.origin + location.pathname + "#sign=" + encodeURIComponent(this.currentSign.id);
          const shareData = {
            title: this.currentSign.name + " · SignSpeak ISL",
            text: this.currentSign.exampleSentence,
            url
          };
          try {
            if (navigator.share) await navigator.share(shareData);
            else {
              await navigator.clipboard.writeText(url);
              notify("Sign link copied");
            }
          } catch (error) {}
        },
        startVoiceSearch() {
          const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SpeechRecognition) {
            notify("Voice search is not supported in this browser");
            return;
          }
          const button = document.getElementById("voiceSignSearch");
          const recognition = new SpeechRecognition();
          recognition.lang = "en-IN";
          recognition.interimResults = false;
          recognition.maxAlternatives = 1;
          button.classList.add("listening");
          button.querySelector("span").textContent = "Listening…";
          recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.trim();
            document.getElementById("signSearch").value = transcript;
            this.query = transcript;
            this.render();
          };
          recognition.onerror = () => notify("I could not hear that search. Please try again.");
          recognition.onend = () => {
            button.classList.remove("listening");
            button.querySelector("span").textContent = "Voice search";
          };
          recognition.start();
        },
        async downloadPack() {
          const button = document.getElementById("downloadSignPack");
          button.disabled = true;
          button.textContent = "Saving…";
          const pack = {
            name: "SignSpeak ISL Core Pack",
            version: 1,
            updatedAt: new Date().toISOString(),
            source: "ISLRTC, Government of India",
            entries: ISL_SIGNS
          };
          try {
            localStorage.setItem("signspeak-isl-offline-pack", JSON.stringify(pack));
            if ("caches" in window) {
              const cache = await caches.open("signspeak-isl-pack-v1");
              await cache.addAll(["/","/manifest.webmanifest","/app-icon.svg","/app-icon-192.png","/app-icon-512.png"]);
            }
            if (navigator.storage && navigator.storage.persist) await navigator.storage.persist();
            const blob = new Blob([JSON.stringify(pack,null,2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "signspeak-isl-core-pack-v1.json";
            link.click();
            URL.revokeObjectURL(url);
            button.textContent = "Saved offline ✓";
            notify("ISL pack is ready offline");
          } catch (error) {
            button.textContent = "Try download again";
            notify("The offline pack could not be saved");
          } finally {
            button.disabled = false;
          }
        }
      };
      window.SignLibrary = SignLibrary;

      const RecognitionHistory = {
        entries: [],
        userId: null,
        async connectUser(userId) {
          this.userId = userId;
          if (!firebaseAvailable || !auth.currentUser || auth.currentUser.uid !== userId) return;
          const snapshot = await getDocs(query(
            collection(db, "users", userId, "recognitionHistory"),
            orderBy("createdAt", "desc"),
            limit(50)
          ));
          this.entries = snapshot.docs.map((entry) => {
            const data = entry.data();
            return {
              id: entry.id,
              text: String(data.text || "Recognized sign"),
              createdAt: data.createdAt && data.createdAt.toDate
                ? data.createdAt.toDate().toISOString()
                : new Date().toISOString()
            };
          });
          if (!document.getElementById("sectionView").classList.contains("view-hidden") &&
              document.getElementById("sectionTitle").textContent === "Sign History") {
            renderUserSection("history");
          }
        },
        disconnectUser() {
          this.userId = null;
          this.entries = [];
        },
        async add(text) {
          const normalizedText = String(text || "").trim();
          if (!normalizedText || !this.userId || !firebaseAvailable ||
              !auth.currentUser || auth.currentUser.uid !== this.userId) return;
          const createdAt = new Date().toISOString();
          const reference = await addDoc(
            collection(db, "users", this.userId, "recognitionHistory"),
            { text: normalizedText, createdAt: serverTimestamp(), source: "sign-ai" }
          );
          this.entries.unshift({ id: reference.id, text: normalizedText, createdAt });
          this.entries = this.entries.slice(0, 50);
          if (!document.getElementById("sectionView").classList.contains("view-hidden") &&
              document.getElementById("sectionTitle").textContent === "Sign History") {
            renderUserSection("history");
          }
        }
      };
      window.RecognitionHistory = RecognitionHistory;

      const holoOrb = document.getElementById("holoOrb");
      const holoMessage = document.getElementById("holoMessage");
      const holoStatus = document.getElementById("holoStatus");
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const assistantCopy = {
        welcome: {
          text: "Welcome! I'm ready to help you communicate.",
          voice: "Hello! I'm ready whenever you are."
        },
        camera: {
          text: "Camera ready. Show your hand sign.",
          voice: "The camera is ready. Please show your sign."
        },
        waiting: { text: "Waiting for your sign..." },
        hand: {
          text: "Hand detected.",
          voice: "I can see your hand."
        },
        recognizing: {
          text: "Understanding your gesture...",
          voice: "Please wait while I understand your message."
        },
        success: {
          text: "Sign recognized successfully.",
          voice: "I understood your message."
        },
        retry: {
          text: "Sign not recognized.",
          voice: "I'm sorry, I couldn't understand that sign. Please try again."
        },
        ready: {
          text: "Ready for your next sign.",
          voice: "I'm ready for your next message."
        }
      };

      function recognizedMessage(rawMeaning) {
        const clean = String(rawMeaning || "")
          .replace(/^This sign means:\s*/i, "")
          .replace(/\s+/g, " ")
          .trim();
        const unclear = !clean || /could not confidently|not recognized|not clear enough|please try again/i.test(clean);
        if (unclear) return null;

        const keyword = clean.replace(/[.!?]+$/g, "").trim().toLowerCase();
        const urgent = {
          help: {
            text: "Help me.",
            voice: "I understand that you need help."
          },
          hospital: {
            text: "Please take me to the hospital.",
            voice: "I understand you need a hospital."
          },
          food: {
            text: "I need food.",
            voice: "You need food."
          },
          medicine: {
            text: "I need my medicine.",
            voice: "You need medicine."
          }
        };
        if (urgent[keyword]) return urgent[keyword];

        const text = clean.charAt(0).toUpperCase() + clean.slice(1);
        const punctuated = /[.!?]$/.test(text) ? text : text + ".";
        const voice = /^I need\b/i.test(punctuated)
          ? punctuated.replace(/^I need\b/i, "You need")
          : punctuated;
        return { text: punctuated, voice };
      }

      const Hologram = {
        busy: false,
        welcomed: false,
        setState(state) {
          holoOrb.classList.remove("listening","detecting","speaking","success","retry");
          if (state) holoOrb.classList.add(state);
          holoStatus.textContent = state === "detecting" ? "Detecting sign"
            : state === "speaking" ? "Speaking translation"
            : state === "listening" ? "Waiting for sign"
            : state === "success" ? "Sign recognized"
            : state === "retry" ? "Try again"
            : "Ready";
        },
        show(text, state) {
          this.setState(state);
          holoMessage.textContent = text;
          holoMessage.classList.add("show");
        },
        speak(text) {
          if (!text || !("speechSynthesis" in window)) return Promise.resolve();
          window.speechSynthesis.cancel();
          return new Promise((resolve) => {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = .98;
            utterance.pitch = 1.03;
            utterance.volume = 1;
            let finished = false;
            const finish = () => {
              if (finished) return;
              finished = true;
              resolve();
            };
            utterance.onend = finish;
            utterance.onerror = finish;
            window.speechSynthesis.speak(utterance);
            setTimeout(finish, Math.max(2500, text.length * 95));
          });
        },
        async announce(copy, state) {
          this.show(copy.text, copy.voice ? "speaking" : state);
          if (copy.voice) await this.speak(copy.voice);
          if (state) this.setState(state);
          await wait(260);
        },
        async welcome() {
          if (this.welcomed || this.busy) return;
          this.welcomed = true;
          this.busy = true;
          await this.announce(assistantCopy.welcome);
          this.setState(null);
          this.busy = false;
        },
        async cameraReady() {
          while (this.busy) await wait(120);
          this.busy = true;
          await this.announce(assistantCopy.camera);
          this.show(assistantCopy.waiting.text, "listening");
          this.busy = false;
        },
        waiting() {
          this.show(assistantCopy.waiting.text, "listening");
        },
        async recognize(recognizer) {
          while (this.busy) await wait(120);
          this.busy = true;
          await this.announce(assistantCopy.hand, "detecting");
          this.show(assistantCopy.recognizing.text, "detecting");
          await this.speak(assistantCopy.recognizing.voice);

          try {
            const rawMeaning = await recognizer();
            const result = recognizedMessage(rawMeaning);
            if (!result) {
              await this.notRecognized();
              return null;
            }
            await this.announce(assistantCopy.success, "success");
            this.show(result.text, "success");
            await this.speak(result.voice);
            await wait(650);
            await this.announce(assistantCopy.ready, "listening");
            return result;
          } catch (error) {
            await this.notRecognized();
            throw error;
          } finally {
            this.busy = false;
          }
        },
        async onRecognizedText(text) {
          if (!String(text || "").trim()) return;
          return this.recognize(async () => text);
        },
        async notRecognized() {
          this.show(assistantCopy.retry.text, "retry");
          await this.speak(assistantCopy.retry.voice);
          await wait(650);
          this.show(assistantCopy.waiting.text, "listening");
        },
        reset() {
          this.setState("listening");
          this.show(assistantCopy.waiting.text, "listening");
        }
      };
      window.Hologram = Hologram;

      document.getElementById("holoForm").addEventListener("submit", (event) => {
        event.preventDefault();
        showSpokenSign(document.getElementById("holoInput").value);
      });

      function matchingSignForSpeech(text) {
        const spoken = String(text || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").trim();
        if (!spoken) return null;
        const aliases = {
          hi: "Hello",
          "good morning": "Hello",
          "good afternoon": "Hello",
          "good evening": "Hello",
          thanks: "Thank You",
          "thank you": "Thank You",
          yep: "Yes",
          yeah: "Yes",
          nope: "No",
          goodbye: "Hello"
        };
        const alias = aliases[spoken];
        if (alias) return ISL_SIGNS.find((sign) => sign.name === alias) || null;
        const spokenWords = spoken.split(/\s+/);
        return ISL_SIGNS
          .filter((sign) => {
            const name = sign.name.toLowerCase();
            const isSingleWordName = !name.includes(" ");
            return spoken === name ||
              (!isSingleWordName && spoken.includes(name)) ||
              (isSingleWordName && spokenWords.includes(name)) ||
              sign.keywords.some((keyword) => spoken === keyword);
          })
          .sort((left, right) => right.name.length - left.name.length)[0] || null;
      }

      function showSpokenSign(text) {
        const sign = matchingSignForSpeech(text);
        const image = document.getElementById("spokenSignImage");
        const label = document.getElementById("spokenSignLabel");
        if (!sign) {
          image.hidden = true;
          label.hidden = true;
          Hologram.show("No exact ISL sign image was found. Try one of the 50 library signs.", "retry");
          return;
        }
        image.src = sign.imagePreview.url;
        image.alt = "Official ISL hand sign for " + sign.name;
        image.hidden = false;
        label.textContent = sign.name + " · Official ISLRTC image";
        label.hidden = false;
        Hologram.show("Showing the sign for: " + sign.name, "success");
      }

      function startSpeechToSign() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const button = document.getElementById("speechToSignButton");
        if (!SpeechRecognition) {
          notify("Speech recognition is not supported in this browser. Type a sign meaning instead.");
          return;
        }
        const recognition = new SpeechRecognition();
        recognition.lang = "en-IN";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        button.disabled = true;
        button.textContent = "Listening...";
        recognition.onresult = (event) => {
          const spoken = event.results[0][0].transcript.trim();
          document.getElementById("holoInput").value = spoken;
          showSpokenSign(spoken);
        };
        recognition.onerror = () => notify("I could not hear that. Please try again.");
        recognition.onend = () => {
          button.disabled = false;
          button.textContent = "Speak";
        };
        recognition.start();
      }

      document.getElementById("speechToSignButton").addEventListener("click", startSpeechToSign);

      const videoCapture = document.getElementById("videoCapture");
      const signVideo = document.getElementById("signVideo");
      const recordButton = document.getElementById("recordButton");
      const recordHint = document.getElementById("recordHint");
      const recordTimer = document.getElementById("recordTimer");
      let mediaStream;
      let mediaRecorder;
      let recordedChunks = [];
      let recordedVideoUrl;
      let recordSeconds = 0;
      let recordClock;
      let signFrameClock;
      let signFrames = [];

      function updateRecordTimer() {
        const minutes = String(Math.floor(recordSeconds / 60)).padStart(2,"0");
        const seconds = String(recordSeconds % 60).padStart(2,"0");
        recordTimer.textContent = minutes + ":" + seconds;
      }

      function stopRecording() {
        captureSignFrame();
        if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
        clearInterval(recordClock);
        clearInterval(signFrameClock);
        if (mediaStream) mediaStream.getTracks().forEach((track) => track.stop());
      }

      function captureSignFrame() {
        if (!signVideo.videoWidth || !signVideo.videoHeight) return;
        const scale = Math.min(1, 640 / signVideo.videoWidth);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(signVideo.videoWidth * scale);
        canvas.height = Math.round(signVideo.videoHeight * scale);
        const context = canvas.getContext("2d");
        if (!context) return;
        context.drawImage(signVideo, 0, 0, canvas.width, canvas.height);
        const data = canvas.toDataURL("image/jpeg", 0.76).split(",")[1];
        if (data) {
          if (signFrames.length >= 6) signFrames.shift();
          signFrames.push({
            inlineData: {
              data,
              mimeType: "image/jpeg"
            }
          });
        }
      }

      async function recognizeSignMeaning() {
        if (!signFrames.length) {
          throw new Error("No camera frames were captured");
        }
        const languageButton = document.querySelector(".holo-language-option.active");
        const language = languageButton
          ? languageButton.dataset.language
          : "the selected sign language";
        const prompt = [
          "Analyze these ordered camera frames of one person making a sign.",
          "The selected language is " + language + ".",
          "Identify the sign only when you are reasonably confident.",
          "Return one short plain-text sentence in the form: This sign means: [meaning].",
          "If the sign is unclear, return exactly: I could not confidently identify this sign. Please try again with both hands visible.",
          "Do not use markdown and do not invent a meaning."
        ].join(" ");
        const result = await signRecognitionModel.generateContent([prompt, ...signFrames]);
        const meaning = result.response.text().replace(/\s+/g, " ").trim();
        if (!meaning) throw new Error("The recognition model returned no meaning");
        return meaning.slice(0, 240);
      }

      function recognitionErrorMessage(error) {
        const code = String(error && error.code || "");
        if (code.includes("app-check") || code.includes("unauthorized") || code.includes("permission")) {
          return "Sign recognition needs Firebase AI Logic and App Check enabled for this app.";
        }
        if (code.includes("quota") || code.includes("resource-exhausted")) {
          return "Sign recognition is temporarily unavailable because the AI quota was reached.";
        }
        return "I could not analyze this sign right now. Please try again.";
      }

      function cameraErrorMessage(error) {
        const messages = {
          NotAllowedError: "Camera access was blocked. Allow camera permission in your browser and try again.",
          SecurityError: "Camera access was blocked by the browser security settings.",
          NotFoundError: "No camera is available to this browser. Connect or enable a webcam, then allow camera access in Windows Settings > Privacy & security > Camera.",
          DevicesNotFoundError: "No camera is available to this browser. Connect or enable a webcam, then allow camera access in Windows Settings > Privacy & security > Camera.",
          NotReadableError: "The camera is busy in another app. Close it there and try again.",
          TrackStartError: "The camera is busy in another app. Close it there and try again.",
          OverconstrainedError: "This camera does not support the requested video settings.",
          ConstraintNotSatisfiedError: "This camera does not support the requested video settings.",
          AbortError: "The camera could not start. Please try again."
        };
        return messages[error && error.name] || "Unable to start the camera. Check browser permissions and try again.";
      }

      function createSupportedRecorder(stream) {
        const types = [
          "video/webm;codecs=vp9",
          "video/webm;codecs=vp8",
          "video/webm",
          "video/mp4;codecs=h264",
          "video/mp4"
        ];
        const mimeType = types.find((type) => MediaRecorder.isTypeSupported(type));
        return mimeType
          ? new MediaRecorder(stream, { mimeType })
          : new MediaRecorder(stream);
      }

      async function startRecording() {
        if (!window.isSecureContext) {
          recordHint.textContent = "Camera access requires HTTPS or localhost.";
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          recordHint.textContent = "Camera access is not supported in this browser.";
          return;
        }
        if (!window.MediaRecorder) {
          recordHint.textContent = "Video recording is not supported in this browser";
          return;
        }
        recordButton.disabled = true;
        recordHint.textContent = "Requesting camera permission...";
        try {
          if (mediaStream) mediaStream.getTracks().forEach((track) => track.stop());
          try {
            mediaStream = await navigator.mediaDevices.getUserMedia({
              video: {
                facingMode: { ideal: "user" },
                width: { ideal: 1280 },
                height: { ideal: 720 }
              },
              audio: false
            });
          } catch (error) {
            if (!error || ![
              "OverconstrainedError",
              "ConstraintNotSatisfiedError",
              "NotFoundError",
              "DevicesNotFoundError"
            ].includes(error.name)) {
              throw error;
            }
            mediaStream = await navigator.mediaDevices.getUserMedia({
              video: true,
              audio: false
            });
          }
          if (recordedVideoUrl) URL.revokeObjectURL(recordedVideoUrl);
          signVideo.controls = false;
          signVideo.loop = false;
          signVideo.removeAttribute("src");
          signVideo.srcObject = mediaStream;
          await signVideo.play();
          videoCapture.classList.add("ready","recording");
          recordButton.textContent = "Stop recording";
          recordHint.textContent = "Camera ready. Show your hand sign.";
          await Hologram.cameraReady();
          recordHint.textContent = "Waiting for your sign...";
          recordSeconds = 0;
          updateRecordTimer();
          recordedChunks = [];
          signFrames = [];
          captureSignFrame();
          signFrameClock = setInterval(captureSignFrame, 700);

          mediaRecorder = createSupportedRecorder(mediaStream);
          mediaRecorder.ondataavailable = (event) => {
            if (event.data.size) recordedChunks.push(event.data);
          };
          mediaRecorder.onstop = async () => {
            videoCapture.classList.remove("recording");
            recordButton.textContent = "Record again";
            if (!recordedChunks.length) {
              recordHint.textContent = "No video was captured. Please try again.";
              signVideo.srcObject = null;
              mediaStream = undefined;
              return;
            }
            const recordingType = mediaRecorder.mimeType || recordedChunks[0].type || "video/webm";
            const recording = new Blob(recordedChunks, { type: recordingType });
            recordedVideoUrl = URL.createObjectURL(recording);
            signVideo.srcObject = null;
            mediaStream = undefined;
            signVideo.src = recordedVideoUrl;
            signVideo.controls = true;
            signVideo.loop = true;
            signVideo.muted = true;
            signVideo.play().catch(() => {});
            recordHint.textContent = "Understanding your gesture...";
            try {
              const result = await Hologram.recognize(recognizeSignMeaning);
              if (result) {
                document.getElementById("holoInput").value = result.text;
                RecognitionHistory.add(result.text).catch((historyError) => {
                  console.error("Unable to save recognition history", historyError);
                  notify(firebaseErrorMessage(historyError));
                });
                recordHint.textContent = "Ready for your next sign.";
                if (analytics) logEvent(analytics, "sign_recognized");
              } else {
                recordHint.textContent = "Sign not recognized. Please try again.";
              }
            } catch (error) {
              const message = recognitionErrorMessage(error);
              recordHint.textContent = message;
            }
          };
          mediaRecorder.start(250);
          recordClock = setInterval(() => {
            recordSeconds += 1;
            updateRecordTimer();
            if (recordSeconds >= 30) stopRecording();
          }, 1000);
        } catch (error) {
          if (mediaStream) mediaStream.getTracks().forEach((track) => track.stop());
          mediaStream = undefined;
          mediaRecorder = undefined;
          signVideo.srcObject = null;
          recordHint.textContent = cameraErrorMessage(error);
          videoCapture.classList.remove("ready","recording");
          recordButton.textContent = "Try again";
        } finally {
          recordButton.disabled = false;
        }
      }

      recordButton.addEventListener("click", () => {
        if (mediaRecorder && mediaRecorder.state === "recording") stopRecording();
        else startRecording();
      });

      const profileForm = document.getElementById("profileForm");
      const profileStatus = document.getElementById("profileStatus");
      const photoPreview = document.getElementById("photoPreview");
      const profileUpload = document.getElementById("profileUpload");
      let selectedProfilePhoto = "";
      let removeProfilePhoto = false;

      profileUpload.addEventListener("change", () => {
        const file = profileUpload.files[0];
        if (!file) return;
        if (file.size > 500 * 1024) {
          profileStatus.style.color = "#f5c3bd";
          profileStatus.textContent = "Please choose an image smaller than 500KB.";
          profileUpload.value = "";
          return;
        }
        if (!/^image\/(jpeg|png|gif)$/.test(file.type)) {
          profileStatus.style.color = "#f5c3bd";
          profileStatus.textContent = "Please upload a JPG, PNG or GIF image.";
          profileUpload.value = "";
          return;
        }
        removeProfilePhoto = false;
        const reader = new FileReader();
        reader.onload = () => {
          selectedProfilePhoto = String(reader.result || "");
          photoPreview.style.backgroundImage = "url(" + selectedProfilePhoto + ")";
          photoPreview.textContent = "";
          profileStatus.textContent = "";
        };
        reader.readAsDataURL(file);
      });

      document.getElementById("removePhoto").addEventListener("click", () => {
        profileUpload.value = "";
        selectedProfilePhoto = "";
        removeProfilePhoto = true;
        photoPreview.style.backgroundImage = "";
        const name = document.getElementById("profileName").value.trim();
        photoPreview.textContent = name
          ? name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase()
          : "SS";
        profileStatus.textContent = "";
      });

      profileForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const name = document.getElementById("profileName").value.trim();
        const email = document.getElementById("profileEmail").value.trim();
        const username = document.getElementById("profileUsername").value.trim();
        const phone = document.getElementById("profilePhone").value.trim();
        const location = document.getElementById("profileLocation").value.trim();
        const currentPassword = document.getElementById("currentPassword").value;
        const newPassword = document.getElementById("newPassword").value;
        const user = auth.currentUser;
        profileStatus.style.color = "#f5c3bd";

        if (!user) {
          profileStatus.textContent = "Please sign in before updating your profile.";
          authScreen.classList.remove("view-hidden");
          return;
        }
        if (name.length < 2) {
          profileStatus.textContent = "Please enter your full name.";
          document.getElementById("profileName").focus();
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          profileStatus.textContent = "Please enter a valid email address.";
          document.getElementById("profileEmail").focus();
          return;
        }
        if ((newPassword || email !== user.email) && !currentPassword) {
          profileStatus.textContent = "Enter your current password before changing email or password.";
          document.getElementById("currentPassword").focus();
          return;
        }
        if (newPassword && (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/\d/.test(newPassword))) {
          profileStatus.textContent = "The new password needs 8 characters, one uppercase letter and one number.";
          document.getElementById("newPassword").focus();
          return;
        }

        const saveButton = profileForm.querySelector('[type="submit"]');
        saveButton.disabled = true;
        saveButton.textContent = "Saving...";
        try {
          if (currentPassword) {
            const credential = EmailAuthProvider.credential(user.email, currentPassword);
            await reauthenticateWithCredential(user, credential);
          }
          if (email !== user.email) await updateEmail(user, email);
          if (newPassword) await updatePassword(user, newPassword);

          let photoURL = selectedProfilePhoto || user.photoURL || "";
          if (removeProfilePhoto) photoURL = "";

          await updateProfile(user, {
            displayName: name
          });
          await setDoc(doc(db, "users", user.uid), {
            name,
            email,
            username,
            phone,
            location,
            photoURL,
            updatedAt: serverTimestamp()
          }, { merge: true });

          applyUserToInterface(user, { name, email, username, phone, location, photoURL });
          selectedProfilePhoto = "";
          removeProfilePhoto = false;
          profileUpload.value = "";
          document.getElementById("currentPassword").value = "";
          document.getElementById("newPassword").value = "";
          profileStatus.style.color = "#cde8df";
          profileStatus.textContent = "Your profile changes have been saved.";
          if (analytics) logEvent(analytics, "profile_update");
          notify("Profile saved");
        } catch (error) {
          profileStatus.style.color = "#f5c3bd";
          profileStatus.textContent = firebaseErrorMessage(error);
        } finally {
          saveButton.disabled = false;
          saveButton.textContent = "Save changes";
        }
      });

      document.querySelectorAll(".profile-tab").forEach((button) => {
        button.addEventListener("click", () => {
          document.querySelectorAll(".profile-tab").forEach((item) => item.classList.remove("active"));
          button.classList.add("active");
          notify(button.getAttribute("aria-label"));
        });
      });

      document.querySelectorAll(".city-card").forEach((card) => {
        card.addEventListener("click", () => {
          document.querySelectorAll(".city-card").forEach((item) => item.classList.remove("selected"));
          card.classList.add("selected");
          document.getElementById("currentCity").textContent = card.dataset.city;
          document.getElementById("currentTemp").textContent = card.dataset.temp;
        });
      });

      const pageParams = new URLSearchParams(window.location.search);
      const requestedView = pageParams.get("view");
      if (["home","library","saved","sign-ai","history","profile"].includes(requestedView)) {
        showView(requestedView);
      }
      if (pageParams.get("show") === "login") {
        authScreen.classList.remove("view-hidden");
      }

    })();
  </script>
</body>
</html>`;

const route = createRouter({ page });

export default {
  fetch: route
};
