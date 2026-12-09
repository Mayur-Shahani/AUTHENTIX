import { useState } from "react";
import { API_URL } from "../config/api";
import axios from "axios";
import { Link } from "react-router-dom";
import PasswordInput from "../components/PasswordInput";

const ForgotPassword = () => {
    const [form, setForm] = useState({
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (loading) return;

        setError("");
        setSuccess("");

        if (!form.email.trim() || !form.password || !form.confirmPassword) {
            setError("Please complete all fields.");
            return;
        }

        if (form.password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                `${API_URL}/api/auth/reset-password`,
                { ...form, email: form.email.trim() }
            );
            setSuccess(response.data.message);
            setForm({ email: "", password: "", confirmPassword: "" });
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Unable to reset your password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <main className="auth-card">
                <div className="auth-brand">AUTHENTIX<span>.</span></div>
                <p className="auth-subtitle">SECURE ACCESS PLATFORM</p>
                <h1>Reset password</h1>
                <p className="auth-description">
                    Enter your registered email address and choose a new password.
                </p>

                {success ? (
                    <p className="success-message" role="status">{success}</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="reset-email">Registered email address</label>
                        <input
                            id="reset-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="name@example.com"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="new-password">New password</label>
                        <PasswordInput
                            id="new-password"
                            name="password"
                            autoComplete="new-password"
                            placeholder="At least 6 characters"
                            minLength="6"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="confirm-new-password">Confirm new password</label>
                        <PasswordInput
                            id="confirm-new-password"
                            name="confirmPassword"
                            autoComplete="new-password"
                            placeholder="Re-enter your new password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            required
                        />

                        {error && <p className="error-message" role="alert">{error}</p>}

                        <button type="submit" disabled={loading}>
                            {loading ? "Resetting password..." : "Reset password"}
                        </button>
                    </form>
                )}

                {!success && (
                    <p className="demo-reset-notice">
                        Demonstration only: this reset does not verify email ownership.
                        Anyone who knows a registered email address can change its password.
                    </p>
                )}

                <p className="auth-footer">
                    <Link to="/login">Return to login</Link>
                </p>
                <div className="auth-bottom">PROTECTED BY SECURE AUTHENTICATION</div>
            </main>
        </div>
    );
};

export default ForgotPassword;
