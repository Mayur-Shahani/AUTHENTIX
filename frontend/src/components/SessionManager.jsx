import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000;
const SESSION_EXPIRED_MESSAGE = "You have been signed out due to 15 minutes of inactivity.";
const ACTIVITY_EVENTS = ["pointerdown", "keydown", "mousemove", "scroll", "touchstart"];

const SessionManager = () => {
    const { token, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) return undefined;

        let timeoutId;
        let hasEnded = false;

        const endSession = () => {
            if (hasEnded) return;
            hasEnded = true;
            logout();
            navigate("/login", {
                replace: true,
                state: { message: SESSION_EXPIRED_MESSAGE }
            });
        };

        const resetTimeout = () => {
            window.clearTimeout(timeoutId);
            timeoutId = window.setTimeout(endSession, INACTIVITY_TIMEOUT_MS);
        };

        ACTIVITY_EVENTS.forEach((eventName) => {
            window.addEventListener(eventName, resetTimeout, { passive: true });
        });
        resetTimeout();

        const interceptorId = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                const headers = error.config?.headers;
                const authorization = typeof headers?.get === "function"
                    ? headers.get("Authorization")
                    : headers?.Authorization || headers?.authorization;

                if (error.response?.status === 401 && authorization) {
                    endSession();
                }

                return Promise.reject(error);
            }
        );

        return () => {
            window.clearTimeout(timeoutId);
            ACTIVITY_EVENTS.forEach((eventName) => {
                window.removeEventListener(eventName, resetTimeout);
            });
            axios.interceptors.response.eject(interceptorId);
        };
    }, [logout, navigate, token]);

    return null;
};

export default SessionManager;
