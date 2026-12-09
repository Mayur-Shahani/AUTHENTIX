import { useCallback, useState } from "react";
import { API_URL } from "../config/api";
import axios from "axios";
import { AuthContext } from "./AuthContextBase";

if (import.meta.env.DEV) {
    const serverId = import.meta.env.VITE_AUTHENTIX_DEV_SERVER_ID;
    const previousServerId = localStorage.getItem("authentixDevServerId");

    if (serverId && serverId !== previousServerId) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.setItem("authentixDevServerId", serverId);
    }
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);
    const [token, setToken] = useState(localStorage.getItem("token") || "");

    const login = async (email, password) => {
        const response = await axios.post(`${API_URL}/api/auth/login`, { email, password });
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        setToken(response.data.token);
        setUser(response.data.user);
        return response.data.user;
    };

    const signup = async (data) => {
        return await axios.post(`${API_URL}/api/auth/register`, data);
    };

    const updateUser = (updatedUser) => {
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
    };

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken("");
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, login, signup, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};
