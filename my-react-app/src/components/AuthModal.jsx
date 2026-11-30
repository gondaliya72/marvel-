import React, { useState, useEffect } from "react";

const AuthModal = ({ mode, onClose, onSwitchMode, onSuccess }) => {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");

  const isSignUp = mode === "signup";

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = (e) => {
    e.preventDefault();

    if (step === "email") {
      if (!email.trim()) {
        setError("Email cannot be blank. Enter an email address.");
        return;
      }
      if (!validateEmail(email)) {
        setError("Please enter a valid email address.");
        return;
      }
      setError("");
      setStep("password");
      return;
    }

    if (isSignUp && !fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");
    onSuccess(email.trim());
  };

  return (
    <div
      className="auth-page-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="auth-page-backdrop" aria-hidden="true" />

      <button
        type="button"
        className="auth-page-close"
        onClick={onClose}
        aria-label="Close authentication page"
      >
        &times;
      </button>

      <div className="auth-page-container">
        <img
          src="https://www.marvel.com/assets/svg/marvel-logo.svg"
          alt="Marvel"
          className="auth-marvel-logo"
        />

        <div className="auth-card">
          <div className="mydisney-brand" aria-label="MyDisney">
            <span className="mydisney-my">My</span>
            <span className="mydisney-disney">Disney</span>
          </div>

          <h1 id="auth-modal-title" className="auth-card-title">
            {step === "email"
              ? isSignUp
                ? "Create your account to continue"
                : "Enter your email to continue"
              : isSignUp
                ? "Finish creating your account"
                : "Enter your password"}
          </h1>

          <p className="auth-card-subtitle">
            {step === "email" ? (
              isSignUp ? (
                <>
                  Sign up for Marvel with your MyDisney account to unlock
                  comics, movies, and experiences.
                </>
              ) : (
                <>
                  Log in to Marvel with your MyDisney account. If you don&apos;t
                  have one, you will be prompted to create one.
                </>
              )
            ) : (
              <>
                Using <strong className="auth-email-pill">{email}</strong>{" "}
                <button
                  type="button"
                  className="auth-inline-link"
                  onClick={() => {
                    setStep("email");
                    setError("");
                  }}
                >
                  Change
                </button>
              </>
            )}
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {step === "email" ? (
              <div className="auth-field-wrap">
                <input
                  type="email"
                  className={`auth-input ${error ? "has-error" : ""}`}
                  placeholder="Email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  autoFocus
                  aria-label="Email"
                />
              </div>
            ) : (
              <>
                {isSignUp && (
                  <div className="auth-field-wrap">
                    <input
                      type="text"
                      className={`auth-input ${error && !fullName.trim() ? "has-error" : ""}`}
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (error) setError("");
                      }}
                      autoFocus
                      aria-label="Full Name"
                    />
                  </div>
                )}

                <div className="auth-field-wrap">
                  <input
                    type="password"
                    className={`auth-input ${error && (!isSignUp || fullName.trim()) ? "has-error" : ""}`}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    autoFocus={!isSignUp}
                    aria-label="Password"
                  />
                </div>
              </>
            )}

            {error && (
              <p className="auth-error-msg" role="alert">
                <span className="auth-error-icon" aria-hidden="true">
                  !
                </span>
                {error}
              </p>
            )}

            <button type="submit" className="auth-continue-btn">
              {step === "email"
                ? "Continue"
                : isSignUp
                  ? "Create Account"
                  : "Log In"}
            </button>
          </form>

          <div className="auth-mode-switch">
            {isSignUp ? (
              <>
                Already have a MyDisney account?{" "}
                <button
                  type="button"
                  className="auth-inline-link"
                  onClick={() => onSwitchMode("login")}
                >
                  Log In
                </button>
              </>
            ) : (
              <>
                New to Marvel?{" "}
                <button
                  type="button"
                  className="auth-inline-link"
                  onClick={() => onSwitchMode("signup")}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          <hr className="auth-divider" />

          <div className="auth-footer">
            <p className="auth-footer-heading">
              Marvel is part of The Walt Disney Family of Companies.
            </p>
            <p className="auth-footer-copy">
              MyDisney lets you seamlessly log in to services and experiences
              across The Walt Disney Family of Companies, such as Disney+, ESPN,
              Walt Disney World,{" "}
              <a
                href="https://www.disney.com"
                target="_blank"
                rel="noreferrer"
                className="auth-footer-link"
              >
                and more.
              </a>
            </p>

            <div className="auth-family-logos" aria-hidden="true">
              <span>Disney+</span>
              <span className="logo-hulu">hulu</span>
              <span className="logo-espn">ESPN</span>
              <span className="logo-natgeo">NAT GEO</span>
              <span className="logo-abc">abc</span>
              <span className="logo-marvel">MARVEL</span>
              <span className="logo-sw">STAR WARS</span>
              <span>Disney PARKS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
