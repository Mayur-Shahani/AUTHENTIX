import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import SessionManager from "./components/SessionManager";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import Users from "./pages/Users";
import Profile from "./pages/Profile";
import Security from "./pages/Security";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <SessionManager />
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />

                    <Route element={<ProtectedRoute allowedRole="Admin" />}>
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/users" element={<Users />} />
                    </Route>

                    <Route element={<ProtectedRoute allowedRole="User" />}>
                        <Route path="/dashboard" element={<UserDashboard />} />
                    </Route>

                    <Route element={<ProtectedRoute />}>
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/security" element={<Security />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
