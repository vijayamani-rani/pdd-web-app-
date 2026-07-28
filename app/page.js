"use client";

import { useEffect, useState } from "react";

function Logo() {
  return (
    <div className="logo" aria-label="Shrunh">
      <span className="logo-shape one" />
      <span className="logo-shape two" />
      <strong>SHRUNH</strong>
    </div>
  );
}

export default function Home() {
  const [view, setView] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("shrunh-user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  function changeView(next) {
    setView(next);
    setMessage("");
    setPassword("");
  }

  function submit(event) {
    event.preventDefault();
    if (!email.includes("@")) return setMessage("Enter a valid email address.");
    if (view !== "forgot" && password.length < 6) return setMessage("Password must be at least 6 characters.");
    if (view === "signup" && name.trim().length < 2) return setMessage("Enter your name.");

    if (view === "forgot") {
      setMessage("Reset link sent. Check your email.");
      return;
    }

    const activeUser = {
      name: view === "signup" ? name.trim() : user?.name || "Rahul",
      email
    };
    localStorage.setItem("shrunh-user", JSON.stringify(activeUser));
    setUser(activeUser);
    setView("welcome");
    setMessage("");
  }

  function logout() {
    setView("login");
    setPassword("");
  }

  const title =
    view === "signup"
      ? "Create Your Account"
      : view === "forgot"
        ? "Forget Password?"
        : `Welcome Back, ${user?.name || "Rahul"}`;

  return (
    <main>
      <div className="ribbon ribbon-one" />
      <div className="ribbon ribbon-two" />
      <div className="ribbon ribbon-three" />
      <div className="glow" />

      <section className="glass-card">
        <Logo />

        {view === "welcome" ? (
          <div className="welcome-view">
            <h1>Welcome, {user?.name || "Rahul"}!</h1>
            <p>You have successfully logged in.</p>
            <button className="login-button" onClick={logout}>Logout</button>
          </div>
        ) : (
          <>
            <h1>{title}</h1>
            <form onSubmit={submit} noValidate>
              {view === "signup" && (
                <label>
                  <span>Full name</span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                  />
                </label>
              )}

              <label>
                <span>Email address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </label>

              {view !== "forgot" && (
                <label>
                  <span>Password</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete={view === "signup" ? "new-password" : "current-password"}
                  />
                </label>
              )}

              {view === "login" && (
                <button className="forgot" type="button" onClick={() => changeView("forgot")}>
                  Forget Password ?
                </button>
              )}

              {message && <p className="message">{message}</p>}

              <button className="login-button" type="submit">
                {view === "signup" ? "Sign Up" : view === "forgot" ? "Send Reset Link" : "Login"}
              </button>
            </form>

            <p className="switch">
              {view === "signup" ? "Already a member ?" : view === "forgot" ? "Remember password ?" : "Are You New Member ?"}
              <button onClick={() => changeView(view === "login" ? "signup" : "login")}>
                {view === "login" ? "Sign UP" : "Login"}
              </button>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
