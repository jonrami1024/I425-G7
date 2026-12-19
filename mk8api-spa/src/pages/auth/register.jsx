/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: register.jsx
 * Description:
 */

import {Button} from 'react-bootstrap';
import {useState} from 'react';
import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../../hooks/useAuth";
import "../../assets/css/auth.css";
import React from 'react';

const Register = () => {
    //set default role 4: basic user
    const [account, setAccount] = useState({});
    const navigate = useNavigate();
    const {isLoading, error, register} = useAuth()
    const createAccount = (e) => {
        e.preventDefault();
        register(account, () =>
            navigate("/login", {state: {registered: true}}));
        }
        // handle change event in the four text boxes
    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setAccount({
        ...account,
        [name]: name === "role" ? Number(value) : value,
        });
    };
    return (
        <>
           <div className="main-heading">
                <div className="container">Authorization</div>
            </div>
            <div className="sub-heading">
                <div className="container">Sign up</div>
            </div>
            <div className="main-content container">
                <div className="auth-container">
                    {error && <div className="message" style={{color: "red"}}>{error}</div>}
                    {isLoading && <div className="message image-loading">
                        Please wait while data is being loaded
                        <img src="/src/assets/img/loading.gif" alt="Loading ......"/>
                    </div>}
                    <form className="form-auth" onSubmit={createAccount}>
                        <h3>Let's Get Started</h3>
                        <div className="form-group">
                            <div>
                                <label>Name</label>
                                <input type="text" name="name" required onChange={handleInputChange}/>
                            </div>
                            <div>
                                <label>Email</label>
                                <input type="email" name="email" required onChange={handleInputChange}/>
                            </div>
                            <div>
                                <label>Username</label>
                                <input
                                    type="text"
                                    name="username"
                                    required
                                    minLength={4}
                                    maxLength={20}
                                    title="Username must be at least 4 characters long"
                                    onChange={handleInputChange}/>
                            </div>
                            <div>
                                <label>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    minLength={8}
                                    maxLength={20}
                                    title="Password must be at least 8 characters long"
                                    onChange={handleInputChange}/>
                            </div>
                            <div className="button">
                                <Button type="submit">Sign up</Button>
                            </div>
                            <div className="form-footer">
                                <p>Already have an account? <Link to="/login">Sign in</Link></p>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

        </>
    );
};

export default Register;