/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/10/2026
 * File: calculatorRoutes.jsx
 * Description: Route configuration for build calculator
 */

import React from 'react';
import { Route } from 'react-router-dom';
import Calculator from '../pages/calculator/calculator.jsx';

const CalculatorRoutes = () => {
    return (
        <>
            <Route path="buildcalculator" element={<Calculator />} />
            <Route path="calculator" element={<Calculator />} />
            <Route path="Buildcalculator" element={<Calculator />} />
        </>
    );
};

export default CalculatorRoutes;


