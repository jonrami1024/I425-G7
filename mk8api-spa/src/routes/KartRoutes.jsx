/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: KartRoutes.jsx
 * Description:
 */

import {Route} from 'react-router-dom';
import Karts from "../pages/karts/karts.jsx";
import Kart from "../pages/karts/kart.jsx";
import CharacterBuilds from "../pages/character/CharacterBuilds.jsx";

import React from 'react';

const KartRoutes = () => {
    return (
        <>
            <Route path="karts" element={<Karts/>}>
                <Route index element={<p>Select a kart to view details.</p>}/>
                <Route path=":kartId" element={<Kart/>}>

                    <Route path="builds" element={<CharacterBuilds/>}/>
                </Route>
            </Route>
        </>
    );
};

export default KartRoutes;