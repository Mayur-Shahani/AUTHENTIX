import { useCallback, useEffect, useMemo, useState } from "react";
import { API_URL } from "../config/api";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Users = () => {
    const { token, logout } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editing, setEditing] = useState(null);

    const headers = useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);

    const fetchUsers = useCallback(async () => {
        const response = await axios.get(`${API_URL}/api/users`, { headers });
        return response.data;
    }, [headers]);

    useEffect(() => {
        fetchUsers()
            .then(data => {
                setUsers(data);
                setError("");
            })
            .catch(() => setError("Unable to load users."))
            .finally(() => setLoading(false));
    }, [fetchUsers]);

    const saveUser = async () => {
        setError("");
        try {
            await axios.put(`${API_URL}/api/users/${editing._id}`, {
                fullName: editing.fullName,
                email: editing.email,
                role: editing.role
            }, { headers });

            setEditing(null);
            setUsers(await fetchUsers());
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update user.");
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        setError("");
        try {
            await axios.delete(`${API_URL}/api/users/${id}`, { headers });
            setUsers(await fetchUsers());
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete user.");
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">AUTHENTIX<span>.</span></div>
                <p className="sidebar-label">MAIN MENU</p>
                <nav aria-label="Main navigation">
                    <Link className="sidebar-link" to="/admin">Dashboard</Link>
                    <Link className="sidebar-link active" to="/users" aria-current="page">User Management</Link>
                    <Link className="sidebar-link" to="/profile">My Profile</Link>
                </nav>
                <button type="button" className="logout-button" onClick={logout}>Log out</button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">ADMINISTRATION</p>
                        <h1>User Management</h1>
                    </div>
                    <span className="user-count">
                        {loading ? "Loading users..." : error ? "Users unavailable" : `${users.length} Registered Users`}
                    </span>
                </header>

                <section className="recent-section">
                    <div className="section-heading">
                        <div>
                            <p>ACCOUNT CONTROL</p>
                            <h2>All Users</h2>
                        </div>
                    </div>

                    {error && <p className="error-message" role="alert">{error}</p>}

                    <div className="table-wrapper">
                        <table aria-label="User management">
                            <thead>
                                <tr>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td className="table-empty-state" colSpan="4">Loading users...</td></tr>
                                ) : error ? (
                                    <tr><td className="table-empty-state" colSpan="4">User data is unavailable.</td></tr>
                                ) : users.length === 0 ? (
                                    <tr><td className="table-empty-state" colSpan="4">No user records to display.</td></tr>
                                ) : (
                                    users.map(item => (
                                        <tr key={item._id}>
                                            <td>{editing?._id === item._id ? <input aria-label={`Edit full name for ${item.fullName}`} value={editing.fullName} onChange={e => setEditing({ ...editing, fullName: e.target.value })} /> : item.fullName}</td>
                                            <td>{editing?._id === item._id ? <input aria-label={`Edit email for ${item.fullName}`} type="email" value={editing.email} onChange={e => setEditing({ ...editing, email: e.target.value })} /> : item.email}</td>
                                            <td>
                                                {editing?._id === item._id ? (
                                                    <select aria-label={`Edit role for ${item.fullName}`} value={editing.role} onChange={e => setEditing({ ...editing, role: e.target.value })}>
                                                        <option value="User">User</option>
                                                        <option value="Admin">Admin</option>
                                                    </select>
                                                ) : <span className="role-badge">{item.role}</span>}
                                            </td>
                                            <td>
                                                {editing?._id === item._id ? (
                                                    <>
                                                        <button type="button" className="small-button" onClick={saveUser}>Save</button>
                                                        <button type="button" className="small-button secondary-button" onClick={() => setEditing(null)}>Cancel</button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button type="button" className="small-button" onClick={() => setEditing({ ...item })}>Edit</button>
                                                        <button type="button" className="small-button delete-button" onClick={() => deleteUser(item._id)}>Delete</button>
                                                    </>
                                                )}
                                            </td>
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

export default Users;





