/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: unauthorized.jsx
 * Description: Unauthorized page
 */

import unauthorizedImg from '../../assets/img/unauthorized.png';

import React from 'react';

const Unauthorized = () => {
    return (
        <>
            <div className="main-heading">
                <img src={unauthorizedImg} alt="unauthorized" className="error-image" width="150"/>
                <div className="container error">Error</div>
            </div>
            <div className="sub-heading">
                <div className="container">Unauthorized Access</div>
            </div>
            <div className="main-content container center">
                You are not authorized to view this page.
            </div>
        </>
    );
};

export default Unauthorized;