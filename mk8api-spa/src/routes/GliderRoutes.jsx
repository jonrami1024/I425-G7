/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: GliderRoutes.jsx
 * Description:
 */
import React from 'react';
import {Route} from 'react-router-dom';
import Glider from "../pages/gliders/glider.jsx";
import Gliders from "../pages/gliders/gliders.jsx";
import GliderBuilds from "../pages/gliders/GliderBuilds.jsx";
import GliderStats from "../pages/gliders/GliderStats.jsx";
const GliderRoutes = () => {
    return (
        <>
            <Route path="gliders" element={<Gliders/>}>
                <Route index element={<p>Select a Glider to view details.</p>}/>
                <Route path=":gliderId" element={<Glider/>}>
                    <Route index element={<GliderStats/>}/>
                    <Route path="stats" element={<GliderStats/>}/>
                    <Route path="builds" element={<GliderBuilds/>}/>
                </Route>
            </Route>
        </>
    );
};

export default GliderRoutes;

