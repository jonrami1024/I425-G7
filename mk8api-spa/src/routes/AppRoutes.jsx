/**
 * Author: Jonathan Ramirez-Molina
 * Date: 11/24/2026
 * File: AppRoutes.jsx
 * Description:
 */

import {BrowserRouter,Routes,Route}from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/home";
import NoMatch from "../pages/nomatch";
import CharacterRoutes from "./CharacterRoutes.jsx";
import KartRoutes from "./KartRoutes.jsx";
import TireRoutes from "./TireRoutes.jsx";
import GliderRoutes from "./GliderRoutes.jsx";
import Buildcalculator from "../pages/buildcalculator.jsx";
import BuildRoutes from "./BuildRoutes.jsx";
import Submitbuild from "../pages/submitbuild.jsx";



const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout/>}>
                    <Route index element={<Home/>}/>
                    <Route path="*" element={<NoMatch/>}/>
                    {CharacterRoutes()}
                    {KartRoutes()}
                    {TireRoutes()}
                    {GliderRoutes()}
                    <Route path="Buildcalculator" element={<Buildcalculator/>}/>
                    {BuildRoutes()}
                    <Route path="Submitbuild" element={<Submitbuild/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;