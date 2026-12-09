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
import CharacterBuilds from "../pages/character/CharacterBuilds.jsx";
const TireRoutes = () => {
    return (
        <>
            <Route path="tires" element={<Tires/>}>
                <Route index element={<p>Select a tire to view details.</p>}/>
                <Route path=":tireId" element={<Tire/>}>

                    <Route path="builds" element={<CharacterBuilds/>}/>
                </Route>
            </Route>
        </>
    );
};

export default TireRoutes;