import { useState } from "react";
import { API_URL } from "../config/api";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Profile = () => {
    const { user, token, updateUser } = useAuth();

    const [isEditing, setIsEditing] = useState(false);
    const [fullName, setFullName] = useState(user?.fullName || "");
    const [email, setEmail] = useState(user?.email || "");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleEdit = () => {
        setFullName(user?.fullName || "");
        setEmail(user?.email || "");
        setMessage("");
        setError("");
        setIsEditing(true);
    };

    const handleCancel = () => {
        setFullName(user?.fullName || "");
        setEmail(user?.email || "");
        setMessage("");
        setError("");
        setIsEditing(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        setLoading(true);

        try {
            const response = await axios.put(
                `${API_URL}/api/users/${user.id || user._id}`,
                { fullName: fullName.trim(), email: email.trim() },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            updateUser(response.data.user);
            setMessage("Profile updated successfully.");
            setIsEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update profile.");
        } finally {
            setLoading(false);
        }
    };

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
                <h1>My Profile</h1>
                <p className="auth-description">View and manage your personal account information.</p>

                <section className="profile-card">
                    <div className="profile-card-heading">
                        <div className="user-profile-avatar">
                            {user?.fullName?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2>{user?.fullName}</h2>
                            <span>{user?.role} Account</span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="profile-full-name">Full Name</label>
                        <input
                            id="profile-full-name"
                            value={isEditing ? fullName : user?.fullName || ""}
                            onChange={e => setFullName(e.target.value)}
                            readOnly={!isEditing}
                            required
                        />

                        <label htmlFor="profile-email">Email Address</label>
                        <input
                            id="profile-email"
                            type="email"
                            value={isEditing ? email : user?.email || ""}
                            onChange={e => setEmail(e.target.value)}
                            readOnly={!isEditing}
                            required
                        />

                        <label htmlFor="profile-role">Account Role</label>
                        <input id="profile-role" value={user?.role || ""} readOnly />

                        {message && <p className="success-message" role="status">{message}</p>}
                        {error && <p className="error-message" role="alert">{error}</p>}

                        {isEditing ? (
                            <div className="profile-actions">
                                <button type="submit" disabled={loading}>
                                    {loading ? "Saving..." : "Save Changes"}
                                </button>
                                <button type="button" className="cancel-edit-button" onClick={handleCancel} disabled={loading}>
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <button type="button" onClick={handleEdit}>
                                Edit Profile
                            </button>
                        )}
                    </form>
                </section>
            </main>
        </div>
    );
};

export default Profile;
