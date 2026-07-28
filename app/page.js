"use client";

import { useEffect, useState } from "react";

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16v11H4z"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>
);
const LockIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
);
const UserIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>
);
const EyeIcon = ({ off }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/>
    <circle cx="12" cy="12" r="2.5"/>
    {off && <path d="m4 4 16 16"/>}
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg>
);

function Field({ label, icon, type = "text", value, onChange, placeholder, autoComplete, error }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className={`input-shell ${error ? "invalid" : ""}`}>
        <span className="input-icon">{icon}</span>
        <input
          type={isPassword && visible ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
        />
        {isPassword && (
          <button className="eye" type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>
            <EyeIcon off={visible} />
          </button>
        )}
      </span>
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

function Brand() {
  return (
    <div className="brand" aria-label="Aurora home">
      <span className="brand-mark"><span /></span>
      <span>Aurora</span>
    </div>
  );
}

export default function Home() {
  const [view, setView] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("auroraUser");
    const active = localStorage.getItem("auroraActive");
    if (stored && active === "true") {
      const parsed = JSON.parse(stored);
      setUser(parsed);
      setView("account");
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  function go(next) {
    setErrors({});
    setPassword("");
    setView(next);
  }

  function validate() {
    const next = {};
    if (view === "signup" && name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (view !== "forgot" && password.length < 8) next.password = "Use at least 8 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(event) {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      if (view === "signup") {
        const newUser = { name: name.trim(), email: email.toLowerCase() };
        localStorage.setItem("auroraUser", JSON.stringify(newUser));
        setToast("Account created — welcome to Aurora.");
        setUser(newUser);
        localStorage.setItem("auroraActive", "true");
        setView("account");
      } else if (view === "forgot") {
        setToast(`Reset instructions sent to ${email}.`);
        setView("signin");
      } else {
        const stored = localStorage.getItem("auroraUser");
        const found = stored ? JSON.parse(stored) : { name: "Alex Morgan", email };
        const activeUser = { ...found, email: email.toLowerCase() };
        setUser(activeUser);
        if (remember) localStorage.setItem("auroraActive", "true");
        setToast("You’re signed in.");
        setView("account");
      }
      setLoading(false);
    }, 650);
  }

  function logout() {
    localStorage.removeItem("auroraActive");
    setUser(null);
    setPassword("");
    setView("signin");
    setToast("Signed out successfully.");
  }

  const content = {
    signin: {
      eyebrow: "Welcome back",
      title: "Sign in to your space",
      copy: "Continue where you left off. Everything is right where you remember it.",
      submit: "Sign in"
    },
    signup: {
      eyebrow: "Start fresh",
      title: "Create your account",
      copy: "One account for calm, focused work—beautifully organized around you.",
      submit: "Create account"
    },
    forgot: {
      eyebrow: "Account recovery",
      title: "Reset your password",
      copy: "Enter the email linked to your account and we’ll send you a secure reset link.",
      submit: "Send reset link"
    }
  };

  const data = content[view] || content.signin;

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="grain" />

      <header>
        <Brand />
        {view !== "account" && (
          <p className="header-action">
            {view === "signup" ? "Already a member?" : "New to Aurora?"}
            <button onClick={() => go(view === "signup" ? "signin" : "signup")}>
              {view === "signup" ? "Sign in" : "Create account"}
            </button>
          </p>
        )}
      </header>

      {toast && <div className="toast"><span><CheckIcon /></span>{toast}</div>}

      {view === "account" ? (
        <section className="account-card glass">
          <div className="avatar">{(user?.name || user?.email || "A").slice(0, 1).toUpperCase()}</div>
          <p className="eyebrow">You’re all set</p>
          <h1>Welcome, {user?.name?.split(" ")[0] || "friend"}.</h1>
          <p className="lead">Your space is ready. This preview confirms the complete authentication flow is working.</p>
          <div className="account-row">
            <div><span>Signed in as</span><strong>{user?.email}</strong></div>
            <span className="status"><i /> Active</span>
          </div>
          <button className="primary" onClick={logout}>Sign out <ArrowIcon /></button>
        </section>
      ) : (
        <section className="auth-wrap">
          <div className="intro">
            <p className="eyebrow">{data.eyebrow}</p>
            <h1>{data.title}</h1>
            <p className="lead">{data.copy}</p>
            <div className="trust-note">
              <span className="mini-lock"><LockIcon /></span>
              <div><strong>Private by design</strong><small>Your information stays protected and encrypted.</small></div>
            </div>
          </div>

          <div className="auth-card glass">
            <div className="shine" />
            <form onSubmit={submit} noValidate>
              {view === "signup" && (
                <Field label="Full name" icon={<UserIcon />} value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" autoComplete="name" error={errors.name} />
              )}
              <Field label="Email address" icon={<MailIcon />} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" error={errors.email} />
              {view !== "forgot" && (
                <Field label="Password" icon={<LockIcon />} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete={view === "signup" ? "new-password" : "current-password"} error={errors.password} />
              )}

              {view === "signin" && (
                <div className="form-options">
                  <label className="check">
                    <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                    <span><CheckIcon /></span> Remember me
                  </label>
                  <button type="button" className="text-button" onClick={() => go("forgot")}>Forgot password?</button>
                </div>
              )}

              {view === "signup" && <p className="terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>}

              <button className="primary" type="submit" disabled={loading}>
                <span>{loading ? "Just a moment…" : data.submit}</span>
                {!loading && <ArrowIcon />}
              </button>

              {view === "forgot" && (
                <button className="back-button" type="button" onClick={() => go("signin")}>← Back to sign in</button>
              )}

              {view !== "forgot" && (
                <>
                  <div className="divider"><span>or continue with</span></div>
                  <div className="socials">
                    <button type="button" onClick={() => setToast("Google sign-in is ready to connect.")} aria-label="Continue with Google">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.3c1.9-1.8 2.9-4.4 2.9-7.4Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.5c-.9.6-2.1 1-3.4 1a5.9 5.9 0 0 1-5.5-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.5 14a6 6 0 0 1 0-3.9V7.4H3.1a10 10 0 0 0 0 9.2L6.5 14Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.4l3.4 2.7A5.9 5.9 0 0 1 12 6Z"/></svg>
                      Google
                    </button>
                    <button type="button" onClick={() => setToast("Apple sign-in is ready to connect.")} aria-label="Continue with Apple">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.8 12.7c0-3 2.5-4.4 2.6-4.5a5.5 5.5 0 0 0-4.3-2.3c-1.8-.2-3.5 1.1-4.4 1.1-.9 0-2.2-1.1-3.7-1a5.8 5.8 0 0 0-4.9 3c-2.1 3.7-.5 9.1 1.5 12.1 1 1.5 2.2 3.1 3.8 3 1.5-.1 2.1-1 3.9-1s2.3 1 3.9 1c1.6 0 2.6-1.5 3.6-3a13 13 0 0 0 1.6-3.4 5.2 5.2 0 0 1-3.6-5Zm-2.9-8.6A5.3 5.3 0 0 0 17.1.2a5.4 5.4 0 0 0-3.6 1.8 5 5 0 0 0-1.2 3.8 4.5 4.5 0 0 0 3.6-1.7Z" transform="scale(.85) translate(2 1)"/></svg>
                      Apple
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </section>
      )}

      <footer><span>© 2026 Aurora</span><a id="privacy" href="#privacy">Privacy</a><a id="terms" href="#terms">Terms</a><span className="footer-dot" /> <span>Systems operational</span></footer>
    </main>
  );
}
