/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: login.jsx
 * Description:
 */

import {useState} from "react";
import {useAuth} from "../../hooks/useAuth";
import {useNavigate, useLocation, Link} from "react-router-dom";
import {Button} from 'react-bootstrap';
import "../../assets/css/auth.css"
import welcome from "../../assets/img/welcome.png"
import registered from "../../assets/img/registered.png"
import React from 'react';
import unauthorizedImg from "../../assets/img/unauthorized.png";

const Login = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [account, setAccount] = useState({
        username: "",
        password: ""});
    const isRegistered = location.state?.registered;
    const from = location.state?.from?.pathname || "/login";
    const {isLoading, error, isAuthed, login} = useAuth();
    const redirectError = location.state?.error; // from PrivateRoute

    // verify a user's username and password
    const verifyAccount = (e) => {
        e.preventDefault();
        login(account, () => navigate(from, {replace: true}));
    }
    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setAccount({...account, [name]: value}); //spread JSON object
}

    return (
        <>

           <div className="main-heading">
                <div className="container">Authorization</div>
            </div>
            <div className="sub-heading">
                <div className="container">Sign In</div>
            </div>
            <div className="main-content container">
                <div className="auth-container">
                    {(error || redirectError) &&
                        <div className="message" style={{color: "red"}}>
                            {error || redirectError}
                        </div>}
                    {isLoading && <div className="message image-loading">
                        Please wait while data is being loaded
                        <img src="/src/assets/img/loading.gif" alt="Loading ......"/>
                    </div>}
                    {isAuthed ? (
                        <div style={{width: "100%", textAlign: "center"}}>
                            <img src={welcome} alt="welcome" width="250"/>
                            <br/>
                            You have successfully signed in. Click the links in the navbar to explore the app.
                        </div>
                    ) : isRegistered ? (
                        <div style={{width: "100%", textAlign: "center"}}>
                            <img src={registered} alt="welcome" width="250"/>
                            <br/>
                            Account created successfully. Please sign in now.
                        </div>
                    ) : (
                        <form className="form-auth" onSubmit={verifyAccount}>
                            <h3>Welcome Back to the MK8 API</h3>
                            <div className="form-group">
                                <div>
                                    <label>Username</label>
                                    <input
                                        type="text"
                                        placeholder="Username"
                                        value={account.username}
                                        name="username"
                                        required
                                        minLength={4}
                                        maxLength={20}
                                        title="Username must be at least 4 characters long"
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div>
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        value={account.password}
                                        name="password"
                                        required
                                        minLength={8}
                                        maxLength={20}
                                        title="Password must be at least 8 characters long"
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="button">
                                    <Button type="submit" disabled={isLoading}>Sign in</Button>
                                </div>
                                <div className="form-footer">
                                    <p>Don&apos;t have an account? <Link to="/register">Sign up</Link></p>
                                </div>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </>
    );
};

export default Login;