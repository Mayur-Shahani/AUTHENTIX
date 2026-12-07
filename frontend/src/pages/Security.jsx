import { useAuth } from "../context/useAuth";
import { Link } from "react-router-dom";

const Security = () => {
    const { user } = useAuth();

    return (
        <div className="profile-page">
            <header className="profile-header">
                <Link to={user?.role === "Admin" ? "/admin" : "/dashboard"} className="back-link">
                    ← Back to Dashboard
                </Link>
                <div className="sidebar-brand">AUTHENTIX<span>.</span></div>
            </header>

            <main className="profile-content">
                <p className="dashboard-eyebrow">ACCOUNT SETTINGS</p>
                <h1>Account Security</h1>
                <p className="auth-description">
                    Review the security features protecting your account.
                </p>

                <section className="profile-card security-page-card">
                    <div className="security-page-item">
                        <div>
                            <span>01 — AUTHENTICATION</span>
                            <h2>Secure Login</h2>
                            <p>Your account uses password verification and JWT-based authentication.</p>
                        </div>
                        <strong>Enabled</strong>
                    </div>

                    <div className="security-page-item">
                        <div>
                            <span>02 — PASSWORD PROTECTION</span>
                            <h2>Password Encryption</h2>
                            <p>Your password is stored as a bcrypt hash, not as plain text.</p>
                        </div>
                        <strong>Protected</strong>
                    </div>

                    <div className="security-page-item">
                        <div>
                            <span>03 — ACCESS CONTROL</span>
                            <h2>Role-Based Permissions</h2>
                            <p>Your account has {user?.role} access. Restricted features require administrator authorization.</p>
                        </div>
                        <strong>{user?.role}</strong>
                    </div>

                    <div className="security-page-item">
                        <div>
                            <span>04 — SESSION SECURITY</span>
                            <h2>Authenticated Session</h2>
                            <p>Your protected pages require a valid login token.</p>
                        </div>
                        <strong>Active</strong>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Security;
