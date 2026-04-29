import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            alert("Please fill in all fields.");
            return;
        }
        alert(`Welcome back, ${email}! (Demo only – no backend yet)`);
        setEmail("");
        setPassword("");
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">
                    Login to <span className="highlight">BookZone</span>
                </h2>

                <p className="login-subtitle">
                    Access your account and continue your reading journey.
                </p>

                <form onSubmit={handleSubmit} className="login-form">
                    <label className="login-label">Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="login-input"
                    />

                    <label className="login-label">Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="login-input"
                    />

                    <button type="submit" className="login-button">
                        Login
                    </button>
                </form>

                <p className="login-footer">
                    Don’t have an account?{" "}
                    <Link to="/Signup" className="login-link">
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
}
