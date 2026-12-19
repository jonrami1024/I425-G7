/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: AuthRoutes.jsx
 * Description:
 */
import { Route } from 'react-router-dom';
import Register from "../pages/auth/register.jsx";
import Login from "../pages/auth/login.jsx";
import Logout from "../pages/auth/logout.jsx";
import React from 'react';

const AuthRoutes = () => {
    return (
        <>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/logout" element={<Logout />} />
        </>
    );
};

export default AuthRoutes;