import { useEffect, useState } from "react";
import { API_URL } from "../config/api";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const AdminDashboard = () => {
    const { user, token, logout } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(`${API_URL}/api/users`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUsers(response.data);
            } catch {
                setError("Unable to load users.");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [token]);

    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">AUTHENTIX<span>.</span></div>
                <p className="sidebar-label">MAIN MENU</p>
                <nav aria-label="Main navigation">
                    <Link className="sidebar-link active" to="/admin" aria-current="page">Dashboard</Link>
                    <Link className="sidebar-link" to="/users">User Management</Link>
                    <Link className="sidebar-link" to="/profile">My Profile</Link>
                </nav>
                <button type="button" className="logout-button" onClick={logout}>Log out</button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">ADMINISTRATION</p>
                        <h1>Dashboard</h1>
                    </div>
                    <div className="user-info">
                        <div className="avatar" aria-hidden="true">{user?.fullName?.charAt(0).toUpperCase()}</div>
                        <div>
                            <strong>{user?.fullName}</strong>
                            <p>Administrator</p>
                        </div>
                    </div>
                </header>

                <section className="welcome-section">
                    <p>OVERVIEW</p>
                    <h2>Welcome back, {user?.fullName}</h2>
                    <span>Here is what's happening with your platform today.</span>
                </section>

                {error && <p className="error-message" role="alert">{error}</p>}

                <section className="stats-grid">
                    <div className="stat-card">
                        <p>Total Users</p>
                        <h2>{loading ? "..." : users.length}</h2>
                        <span>Registered accounts</span>
                    </div>
                    <div className="stat-card">
                        <p>Administrators</p>
                        <h2>{loading ? "..." : users.filter(item => item.role === "Admin").length}</h2>
                        <span>Admin accounts</span>
                    </div>
                    <div className="stat-card">
                        <p>Normal Users</p>
                        <h2>{loading ? "..." : users.filter(item => item.role === "User").length}</h2>
                        <span>Standard accounts</span>
                    </div>
                </section>

                <section className="recent-section">
                    <div className="section-heading">
                        <div>
                            <p>ACCOUNTS</p>
                            <h2>Recent Users</h2>
                        </div>
                        <Link to="/users">View all</Link>
                    </div>

                    <div className="table-wrapper">
                        <table aria-label="Recent users">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td className="table-empty-state" colSpan="3">Loading users...</td></tr>
                                ) : error ? (
                                    <tr><td className="table-empty-state" colSpan="3">User data is unavailable.</td></tr>
                                ) : users.length === 0 ? (
                                    <tr><td className="table-empty-state" colSpan="3">No user records to display.</td></tr>
                                ) : (
                                    users.slice(0, 5).map(item => (
                                        <tr key={item._id}>
                                            <td>{item.fullName}</td>
                                            <td>{item.email}</td>
                                            <td><span className="role-badge">{item.role}</span></td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AdminDashboard;



