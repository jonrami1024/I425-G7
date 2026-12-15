/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: TireRoutes.jsx
 * Description:
 */

import React from 'react';
import {Route} from 'react-router-dom';
import Tires from "../pages/tires/tires.jsx";
import Tire from "../pages/tires/tire.jsx";
import TireBuilds from "../pages/tires/TireBuilds.jsx";
import TireStats from "../pages/tires/TireStats.jsx";
const TireRoutes = () => {
    return (
        <>
            <Route path="tires" element={<Tires/>}>
                <Route index element={<p>Select a tire to view details.</p>}/>
                <Route path=":tireId" element={<Tire/>}>
                    <Route index element={<TireStats/>}/>
                    <Route path="stats" element={<TireStats/>}/>
                    <Route path="builds" element={<TireBuilds/>}/>
                </Route>
            </Route>
        </>
    );
};

export default TireRoutes;