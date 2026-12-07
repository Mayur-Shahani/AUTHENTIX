import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import PasswordInput from "../components/PasswordInput";

const Signup = () => {
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            await signup(form);
            navigate("/login", { state: { message: "Account created successfully. Please login." } });
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">AUTHENTIX<span>.</span></div>
                <p className="auth-subtitle">SECURE ACCESS PLATFORM</p>
                <h1>Create account</h1>
                <p className="auth-description">Join us by creating your secure account.</p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="signup-full-name">Full name</label>
                    <input id="signup-full-name" name="fullName" type="text" autoComplete="name" placeholder="Your full name" value={form.fullName} onChange={handleChange} required />

                    <label htmlFor="signup-email">Email address</label>
                    <input id="signup-email" name="email" type="email" autoComplete="email" placeholder="name@example.com" value={form.email} onChange={handleChange} required />

                    <label htmlFor="signup-password">Password</label>
                    <PasswordInput
                        id="signup-password"
                        name="password"
                        autoComplete="new-password"
                        placeholder="At least 6 characters"
                        value={form.password}
                        onChange={handleChange}
                        minLength="6"
                        required
                    />

                    <label htmlFor="signup-confirm-password">Confirm password</label>
                    <PasswordInput
                        id="signup-confirm-password"
                        name="confirmPassword"
                        autoComplete="new-password"
                        placeholder="Re-enter your password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />

                    {error && <p className="error-message" role="alert">{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Create account"}
                    </button>
                </form>

                <p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p>
                <div className="auth-bottom">PROTECTED BY SECURE AUTHENTICATION</div>
            </div>
        </div>
    );
};

export default Signup;



