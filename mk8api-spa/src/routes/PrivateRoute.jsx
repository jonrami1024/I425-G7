
/*
 * Author: Jonathan Ramirez-Molina
 * Date: 12/20/2026
 * File: PrivateRoute.jsx
 * Description:
 */

import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Unauthorized from "../pages/auth/unauthorized.jsx";

export default function PrivateRoute({ roles }) {
    const location = useLocation();
    const { isAuthed, user } = useAuth();

    if (!isAuthed) {
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location,
                    error: "You must log in to view this page."
                }}
            />
        );
    }

    // Role check
    if (roles && !roles.includes(user.role)) {
        return <Unauthorized />;
    }

    return <Outlet />;
}
