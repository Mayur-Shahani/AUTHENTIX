import { useAuth } from "../context/useAuth";
import { Link } from "react-router-dom";

const UserDashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="user-dashboard user-layout">
            <aside className="user-sidebar">
                <div className="user-sidebar-brand">
                    AUTHENTIX<span>.</span>
                </div>

                <div className="user-sidebar-section">
                    <p>MAIN MENU</p>
                    <Link to="/dashboard" className="user-nav-link active" aria-current="page">
                        <span>01</span>
                        Dashboard
                    </Link>
                    <Link to="/profile" className="user-nav-link">
                        <span>02</span>
                        My Profile
                    </Link>
                </div>

                <div className="user-sidebar-bottom">
                    <div className="user-sidebar-account">
                        <div className="user-sidebar-avatar">
                            {user?.fullName?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <strong>{user?.fullName}</strong>
                            <span>Normal User</span>
                        </div>
                    </div>
                    <button type="button" onClick={logout} className="user-sidebar-logout">
                        Log out
                    </button>
                </div>
            </aside>

            <div className="user-main">
                <header className="user-topbar">
                    <div>
                        <span>PERSONAL WORKSPACE</span>
                        <h2>Dashboard</h2>
                    </div>
                    <div className="user-top-actions">
                        <span>USER ACCOUNT</span>
                    </div>
                </header>

                <main className="user-content">
                    <section className="user-welcome">
                        <p>WELCOME TO AUTHENTIX</p>
                        <h1>Hello, {user?.fullName}.</h1>
                        <span>Your personal space to manage your account and monitor your security.</span>
                    </section>

                    <section className="user-stats-grid">
                        <div className="user-stat-card">
                            <span>ACCOUNT TYPE</span>
                            <h2>Standard</h2>
                            <p>Normal user access</p>
                        </div>
                        <div className="user-stat-card">
                            <span>ACCOUNT STATUS</span>
                            <h2>Active</h2>
                            <p>Your account is available</p>
                        </div>
                        <div className="user-stat-card">
                            <span>ACCESS LEVEL</span>
                            <h2>Personal</h2>
                            <p>Limited to your own account</p>
                        </div>
                    </section>

                    <section className="user-quick-section">
                        <div className="user-section-heading">
                            <p>QUICK ACCESS</p>
                            <h2>Manage Your Account</h2>
                        </div>

                        <div className="user-quick-grid">
                            <Link to="/profile" className="user-quick-card">
                                <span className="user-quick-number">01</span>
                                <h3>My Profile</h3>
                                <p>View and update your personal information.</p>
                                <span className="user-quick-link">Open Profile →</span>
                            </Link>

                            <Link to="/security" className="user-quick-card"><span className="user-quick-number">02</span>
                                <h3>Account Security</h3>
                                <p>Your account is protected through secure login and authentication.</p>
                                <span className="user-quick-link">Security Overview →</span></Link>
                        </div>
                    </section>

                    <section className="user-activity-section">
                        <div>
                            <p>ACCOUNT INFORMATION</p>
                            <h2>Your Account at a Glance</h2>
                            <span>You are signed in with a standard user account. Administrative features are restricted.</span>
                        </div>
                        <div className="user-activity-status">
                            <span></span>
                            Secure Session
                        </div>
                    </section>

                    <footer className="user-footer">
                        AUTHENTIX. — PERSONAL ACCOUNT SPACE
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default UserDashboard;



