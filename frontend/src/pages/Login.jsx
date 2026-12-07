import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import PasswordInput from "../components/PasswordInput";

const Login = () => {
    const { login } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const loggedUser = await login(email, password);
            navigate(loggedUser.role === "Admin" ? "/admin" : "/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">AUTHENTIX<span>.</span></div>
                <p className="auth-subtitle">SECURE ACCESS PLATFORM</p>
                <h1>Welcome back</h1>
                <p className="auth-description">Enter your credentials to access your account.</p>

                <form onSubmit={handleSubmit}>
                    {location.state?.message && (
                        <p className="success-message" role="status">{location.state.message}</p>
                    )}

                    <label htmlFor="login-email">Email address</label>
                    <input id="login-email" type="email" autoComplete="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />

                    <label htmlFor="login-password">Password</label>
                    <PasswordInput
                        id="login-password"
                        name="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <div className="forgot-password-link">
                        <Link to="/forgot-password">Forgot Password?</Link>
                    </div>

                    {error && <p className="error-message" role="alert">{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <p className="auth-footer">Don't have an account? <Link to="/signup">Create account</Link></p>
                <div className="auth-bottom">PROTECTED BY SECURE AUTHENTICATION</div>
            </div>
        </div>
    );
};

export default Login;
