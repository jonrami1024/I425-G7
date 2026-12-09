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
import CharacterBuilds from "../pages/character/CharacterBuilds.jsx";
const GliderRoutes = () => {
    return (
        <>
            <Route path="gliders" element={<Gliders/>}>
                <Route index element={<p>Select a Glider to view details.</p>}/>
                <Route path=":gliderId" element={<Glider/>}>

                    <Route path="builds" element={<CharacterBuilds/>}/>
                </Route>
            </Route>
        </>
    );
};

export default GliderRoutes;

