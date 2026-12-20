/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: AuthProvider.jsx
 * Description:
 */

import {useState, useEffect, useCallback} from "react";
import{AuthContext} from "./AuthContext";
import settings from "../config/settings";
import axios from "axios"

export const AuthProvider = ({children}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const isAuthed = !!user // just True or False (user is obj or null)

    // Restore user from localStorage on refresh
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        const storedToken = localStorage.getItem("token");
        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
        }
    }, []);

        // login function
    const login = async (account, callback) => {
        setIsLoading(true);
        try {
            const url = settings.baseApiUrl + "/auth/login";
            const response = await axios.post(url, account, {
                headers: {"Content-Type": "application/json"},
            });

            const result = response.data;
            console.log("Login user object:", result.user);
            console.log("Login user_id:", result.user_id);
            console.log("Complete login response:", result);

            // Save user and token
            const userData = {
                user_id: result.user.user_id,
                name: result.user.username,
                email: result.user.email,
                role: result.user.role_id
            };
            setUser(userData);
            setToken(result.jwt);
            localStorage.setItem("user", JSON.stringify(userData));
            localStorage.setItem("token", result.jwt);

            setError(null);
            callback?.(); // optional callback
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) {
                setError("Incorrect username/password. Please try again.");
            } else {
                setError("An error has occurred. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };
    // logout function
    const logout = () => {
        setUser(null);
        setToken(null);
        setError(null);
        setIsLoading(false)
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    };
       // register function
    const register = async (account, callback) => {
        setIsLoading(true);
        try {
            const url = settings.baseApiUrl + "/auth/register";
            await axios.post(url, account, {
                headers: {"Content-Type": "application/json"},
            });

            // account created successfully
            setError(null);

            // Optional callback
            callback?.();
        } catch (err) {
            console.error(err);
            if (err.response?.data?.detail) {
                setError(err.response.data.detail);
            } else {
                setError("An error has occurred. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };
    // Provide Context to children
    return (
        <AuthContext.Provider value={{error, isLoading,
            isAuthed, user, token, login, logout, register}}>
        {children}
        </AuthContext.Provider>
    );
};