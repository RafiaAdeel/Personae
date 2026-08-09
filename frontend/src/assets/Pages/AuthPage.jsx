import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft } from "lucide-react";
import axios from "axios";

const INITIAL_FORM = { name: "", email: "", password: "" };
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 64;

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [passwordError, setPasswordError] = useState("");
  const [isForgot, setIsForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");

  const navigate = useNavigate();

  const handleChange = ({ target }) => {
    setFormData((prev) => ({ ...prev, [target.name]: target.value }));
    if (target.name === "password") setPasswordError("");
  };

  const validatePassword = (pwd) => {
    if (pwd.length < PASSWORD_MIN) return `Password must be at least ${PASSWORD_MIN} characters.`;
    if (pwd.length > PASSWORD_MAX) return `Password must be no more than ${PASSWORD_MAX} characters.`;
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const pwdErr = validatePassword(formData.password);
    if (pwdErr) { setPasswordError(pwdErr); return; }
    if (!isLogin) {
      try {
        const response = await axios.post("http://127.0.0.1:8000/api/users/register/", {
          username: formData.name, email: formData.email, password: formData.password,
        });
        localStorage.setItem("user_id", response.data.id);
        localStorage.setItem("username", response.data.username);
        localStorage.setItem("email", response.data.email);
        navigate("/profile", { state: response.data });
      } catch (err) {
        if (err.response?.status === 400) alert(err.response.data.email?.[0] || "Something went wrong");
        else alert("Something went wrong.");
      }
    } else {
      try {
        const response = await axios.post("http://127.0.0.1:8000/api/users/login/", {
          email: formData.email, password: formData.password,
        });
        localStorage.setItem("user_id", response.data.id);
        localStorage.setItem("username", response.data.username);
        localStorage.setItem("email", response.data.email);
        navigate("/profile", { state: response.data });
      } catch (err) {
        alert(err.response?.data?.detail || "Invalid credentials.");
      }
    }
  };

  const handleForgotReset = async () => {
    const pwdErr = validatePassword(newPassword);
    if (pwdErr) { setNewPasswordError(pwdErr); return; }
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/users/forgot-reset-password/",
        { email: forgotEmail, new_password: newPassword }
      );
      alert(response.data.message);
      setIsForgot(false); setForgotEmail(""); setNewPassword(""); setNewPasswordError("");
    } catch (err) {
      alert(err.response?.data?.email?.[0] || err.response?.data?.detail || "Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400&display=swap');

        .auth-input {
          width: 100%; padding: 11px 12px 11px 40px;
          border-radius: 12px; font-size: 14px;
          outline: none; transition: border-color 0.2s, box-shadow 0.2s;
          font-family: system-ui, sans-serif;
        }
        .dark-side .auth-input {
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(220,110,80,0.25);
          color: #fdf0e8;
        }
        .dark-side .auth-input::placeholder { color: rgba(240,190,160,0.35); }
        .dark-side .auth-input:focus {
          border-color: rgba(220,110,80,0.6);
          box-shadow: 0 0 0 3px rgba(220,110,80,0.1);
        }
        .light-side .auth-input {
          background: #fdf5f0;
          border: 1px solid rgba(220,110,80,0.22);
          color: #3a1a10;
        }
        .light-side .auth-input::placeholder { color: rgba(140,80,60,0.4); }
        .light-side .auth-input:focus {
          border-color: rgba(220,110,80,0.55);
          box-shadow: 0 0 0 3px rgba(220,110,80,0.12);
        }

        .auth-input-pr { padding-right: 40px; }

        .dark-side .auth-btn {
          width: 100%; padding: 13px; border: none; border-radius: 12px;
          font-size: 14px; font-weight: 600; cursor: pointer;
          background: #c8613a; color: #fdf5f0;
          transition: background 0.2s, transform 0.15s; letter-spacing: 0.02em;
        }
        .dark-side .auth-btn:hover { background: #b8502c; transform: translateY(-1px); }

        .light-side .auth-btn {
          width: 100%; padding: 13px; border: none; border-radius: 12px;
          font-size: 14px; font-weight: 600; cursor: pointer;
          background: #c8613a; color: #fdf5f0;
          transition: background 0.2s, transform 0.15s; letter-spacing: 0.02em;
        }
        .light-side .auth-btn:hover { background: #b8502c; transform: translateY(-1px); }

        .dark-side .auth-btn-sm {
          padding: 9px 20px; background: #c8613a; border: none;
          border-radius: 10px; color: #fdf5f0; font-size: 13px;
          font-weight: 600; cursor: pointer; transition: background 0.2s;
        }
        .light-side .auth-btn-sm {
          padding: 9px 20px; background: #c8613a; border: none;
          border-radius: 10px; color: #fdf5f0; font-size: 13px;
          font-weight: 600; cursor: pointer; transition: background 0.2s;
        }

        .aside-char {
          position: absolute; font-family: 'Cormorant Garamond', serif;
          font-style: italic; font-weight: 300; line-height: 1;
          user-select: none; pointer-events: none;
        }
        @keyframes floatA { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-14px) rotate(-5deg)} }
        @keyframes floatB { 0%,100%{transform:translateY(0) rotate(4deg)} 50%{transform:translateY(-10px) rotate(6deg)} }
      `}</style>

      {/* ── LEFT PANEL — always dark ── */}
      <aside
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-center px-16"
        style={{ background: "linear-gradient(135deg, #2b1a1a 0%, #3d2020 50%, #2a1520 100%)" }}
      >
        <div className="absolute rounded-full pointer-events-none" style={{ width: 480, height: 480, top: -160, left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle, rgba(220,110,80,0.13) 0%, transparent 70%)" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ width: 280, height: 280, bottom: -80, left: "5%", background: "radial-gradient(circle, rgba(200,100,150,0.08) 0%, transparent 70%)" }} />

        <span className="aside-char" style={{ fontSize: 140, top: -10, left: -10, color: "rgba(220,110,80,0.07)", animation: "floatA 9s ease-in-out infinite" }}>S</span>
        <span className="aside-char" style={{ fontSize: 120, bottom: -20, right: -8, color: "rgba(220,110,80,0.06)", animation: "floatB 11s ease-in-out infinite 2s" }}>P</span>

        <Link
          to="/"
          className="absolute top-8 left-8 flex items-center gap-2 text-sm transition-colors"
          style={{ color: "rgba(240,190,160,0.5)" }}
          onMouseEnter={e => e.currentTarget.style.color = "#fdf0e8"}
          onMouseLeave={e => e.currentTarget.style.color = "rgba(240,190,160,0.5)"}
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="mb-4" style={{ width: 40, height: 1, background: "linear-gradient(90deg, #e8907a, transparent)" }} />
        <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "rgba(232,144,122,0.6)" }}>
          AI Fashion Stylist
        </p>
        <h1
          className="font-light leading-[1.1] mb-6"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(2.4rem, 4vw, 3.4rem)", color: "#fdf0e8" }}
        >
          Discover Your<br />
          <em style={{ color: "#e8907a", fontStyle: "italic" }}>Perfect Style</em>
        </h1>
        <p className="text-sm font-light leading-relaxed max-w-sm" style={{ color: "rgba(240,190,160,0.58)" }}>
          Join thousands of users who have transformed their wardrobe with our AI-powered styling recommendations.
        </p>

        <div className="flex gap-6 mt-10">
          {[["10k+", "Users"], ["95%", "Accuracy"], ["6", "Features"]].map(([val, lbl]) => (
            <div key={lbl}>
              <p className="font-light" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", color: "#e8907a" }}>{val}</p>
              <p className="text-xs" style={{ color: "rgba(240,190,160,0.45)" }}>{lbl}</p>
            </div>
          ))}
        </div>
      </aside>

      {/* ── RIGHT PANEL — light peachy ── */}
      <main
        className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10"
        style={{ background: "#f5e6df" }}
      >
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="lg:hidden flex items-center gap-2 mb-6 text-sm"
            style={{ color: "rgba(140,80,60,0.6)" }}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          {/* Header */}
          <div className="text-center mb-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: "rgba(180,80,50,0.55)" }}>
              {isLogin ? "Welcome Back" : "Get Started"}
            </p>
            <h2
              className="font-light mb-2"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.9rem", fontStyle: "italic", color: "#3a1a10" }}
            >
              {isLogin ? (isForgot ? "Reset Password" : "Sign In") : "Create Account"}
            </h2>
            <p className="text-m font-light" style={{ color: "rgba(120,60,40,0.65)" }}>
              {isLogin ? (isForgot ? "Enter your email and a new password" : "Sign in to access your personalized style") : "Start your style journey with us today"}
            </p>
            <div className="mx-auto mt-3" style={{ width: 36, height: 1, background: "linear-gradient(90deg, transparent, #e8907a, transparent)" }} />
          </div>

          {/* Tab toggle */}
          <div
            className="light-side flex p-1 rounded-xl mb-7"
            style={{ background: "rgba(180,80,50,0.1)" }}
          >
            {["Sign In", "Sign Up"].map((label, idx) => {
              const active = isLogin === (idx === 0);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => { setIsLogin(idx === 0); setIsForgot(false); setPasswordError(""); }}
                  className="flex-1 py-2.5 text-sm transition-all duration-200 rounded-lg"
                  style={{
                    background: active ? "#f9ede8" : "transparent",
                    color: active ? "#3a1a10" : "rgba(100,45,25,0.45)",
                    fontWeight: active ? 600 : 400,
                    boxShadow: active ? "0 2px 8px rgba(180,60,30,0.1)" : "none",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <div className="light-side">
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <InputField label="Full Name" name="name" icon={User} value={formData.name} onChange={handleChange} placeholder="Enter your name" side="light" />
              )}
              {(!isForgot || !isLogin) && (
                <InputField label="Email Address" name="email" icon={Mail} value={formData.email} onChange={handleChange} placeholder="Enter your email" type="email" side="light" />
              )}
              {(!isForgot || !isLogin) && (
                <div>
                  <InputField
                    label="Password" name="password" icon={Lock}
                    type={showPassword ? "text" : "password"}
                    value={formData.password} onChange={handleChange}
                    placeholder="Min 8 characters"
                    minLength={PASSWORD_MIN} maxLength={PASSWORD_MAX}
                    side="light"
                    rightIcon={
                      <button type="button" onClick={() => setShowPassword(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 z-20" style={{ color: "rgba(140,80,60,0.5)" }}>
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    }
                  />
                  {passwordError && <p className="text-xs mt-1 ml-1" style={{ color: "#c0392b" }}>{passwordError}</p>}
                  {!isLogin && !passwordError && <p className="text-xs mt-1 ml-1" style={{ color: "rgba(140,80,60,0.45)" }}>{PASSWORD_MIN}–{PASSWORD_MAX} characters</p>}
                </div>
              )}

              {isLogin && !isForgot && (
                <div className="flex justify-end">
                  <button type="button" className="text-xs font-medium" style={{ color: "#c8613a" }} onClick={() => setIsForgot(true)}>
                    Forgot password?
                  </button>
                </div>
              )}

              {isLogin && isForgot && (
                <div className="space-y-4">
                  <InputField label="Email Address" name="forgotEmail" icon={Mail} value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} placeholder="Enter your registered email" type="email" side="light" />
                  <div>
                    <InputField label="New Password" name="newPassword" icon={Lock} value={newPassword} onChange={e => { setNewPassword(e.target.value); setNewPasswordError(""); }} placeholder="Min 8 characters" type="password" minLength={PASSWORD_MIN} maxLength={PASSWORD_MAX} side="light" />
                    {newPasswordError && <p className="text-xs mt-1 ml-1" style={{ color: "#c0392b" }}>{newPasswordError}</p>}
                    <p className="text-xs mt-1 ml-1" style={{ color: "rgba(140,80,60,0.45)" }}>{PASSWORD_MIN}–{PASSWORD_MAX} characters</p>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <button type="button" className="text-xs" style={{ color: "rgba(140,80,60,0.6)" }} onClick={() => { setIsForgot(false); setNewPasswordError(""); }}>Cancel</button>
                    <button type="button" className="auth-btn-sm" style={{ padding: "9px 20px", background: "#c8613a", border: "none", borderRadius: 10, color: "#fdf5f0", fontSize: 13, fontWeight: 600, cursor: "pointer" }} onClick={handleForgotReset}>
                      Reset Password
                    </button>
                  </div>
                </div>
              )}

              {!isForgot && (
                <div className="pt-1">
                  <button
                    type="submit"
                    style={{ width: "100%", padding: "13px", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", background: "#c8613a", color: "#fdf5f0", letterSpacing: "0.02em", transition: "background 0.2s, transform 0.15s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#b8502c"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "#c8613a"; e.currentTarget.style.transform = "translateY(0)"; }}
                  >
                    {isLogin ? "Sign In" : "Create Account"}
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Footer note */}
          <p className="text-center text-xs mt-6" style={{ color: "rgba(120,60,40,0.55)" }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              className="font-bold"
              style={{ color: "#c8613a" }}
              onClick={() => { setIsLogin(!isLogin); setIsForgot(false); setPasswordError(""); }}
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

const InputField = ({ label, name, value, onChange, icon: Icon, type = "text", placeholder, rightIcon, minLength, maxLength, side }) => (
  <div>
    <label
      className="block text-xs font-semibold mb-1.5"
      style={{ color: side === "light" ? "rgba(100,40,20,0.7)" : "rgba(240,190,160,0.6)" }}
    >
      {label}
    </label>
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 z-10" style={{ color: side === "light" ? "rgba(180,80,50,0.5)" : "rgba(220,140,100,0.6)" }} />
      <input
        type={type} name={name} value={value} onChange={onChange}
        className="auth-input auth-input-pr"
        style={
          side === "light"
            ? { background: "#fdf5f0", border: "1px solid rgba(220,110,80,0.22)", color: "#3a1a10" }
            : { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(220,110,80,0.25)", color: "#fdf0e8" }
        }
        placeholder={placeholder} minLength={minLength} maxLength={maxLength}
      />
      {rightIcon}
    </div>
  </div>
);

export default AuthPage;