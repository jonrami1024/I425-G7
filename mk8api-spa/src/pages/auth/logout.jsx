/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: logout.jsx
 * Description:
 */

import {useEffect} from "react";
import {useAuth} from "../../hooks/useAuth";
import "../../assets/css/auth.css"
import signout from "../../assets/img/signout.png"
import React from 'react';



const Logout = () => {
    const {isAuthed, error, logout} = useAuth();

    useEffect(() => {
        logout();
    }, [logout]);

    return (
        <>
            <div className="main-heading">
                <div className="container">Authorization</div>
            </div>
            <div className="sub-heading">
                <div className="container">Sign Out</div>
            </div>
            <div className="main-content container" style={{width: "100%", textAlign: "center"}}>
                {error && <div className="message" style={{color: "red"}}>{error}</div>}
                <p>
                    {isAuthed ? (
                      "Logging out..."
                    ) : (
                      <>
                        <img src={signout} alt="signout" width="250" />
                        <p>Thank you for your visit. You have Logged out.</p>
                      </>
                    )}
                </p>
            </div>
        </>
    );
};

export default Logout;