/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: KartRoutes.jsx
 * Description:
 */

import {Route} from 'react-router-dom';
import Karts from "../pages/karts/karts.jsx";
import Kart from "../pages/karts/kart.jsx";
import KartBuilds from "../pages/karts/KartBuilds.jsx";
import KartStats from "../pages/karts/KartStats.jsx";

import React from 'react';

const KartRoutes = () => {
    return (
        <>
            <Route path="karts" element={<Karts/>}>
                <Route index element={<p>Select a kart to view details.</p>}/>
                <Route path=":kartId" element={<Kart/>}>
                    <Route index element={<KartStats/>}/>
                    <Route path="stats" element={<KartStats/>}/>
                    <Route path="builds" element={<KartBuilds/>}/>
                </Route>
            </Route>
        </>
    );
};

export default KartRoutes;