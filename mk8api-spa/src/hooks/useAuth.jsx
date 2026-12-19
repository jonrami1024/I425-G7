/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: useAuth.jsx
 * Description:
 */
import {useContext} from 'react';
import {AuthContext} from "../context/AuthContext.jsx";

export const useAuth = () => {
    return useContext(AuthContext);
};