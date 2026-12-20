/**
 * Author: Jonathan Ramirez-Molina
 * Date: 11/24/2026
 * File: calculator.jsx
 * Description: Build calculator page
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import settings from '../../config/settings.jsx';
import loadingImg from '/src/assets/img/loading.gif';
import '/src/assets/css/character.css';
import '/src/assets/css/calculator.css';
import randomImg from '/src/assets/img/random.png'
import { useAuth } from '../../hooks/useAuth';

const Calculator = () => {
    // dropdown
    const [drivers, setDrivers] = useState([]);
    const [bodies, setBodies] = useState([]);
    const [tires, setTires] = useState([]);
    const [gliders, setGliders] = useState([]);

    // selection
    const [selectedDriver, setSelectedDriver] = useState('');
    const [selectedBody, setSelectedBody] = useState('');
    const [selectedTire, setSelectedTire] = useState('');
    const [selectedGlider, setSelectedGlider] = useState('');

    // result
    const [result, setResult] = useState(null);
    const [loadingOptions, setLoadingOptions] = useState(true);
    const [loadingStats, setLoadingStats] = useState(false);
    const [error, setError] = useState(null);

    // auth
    const { token } = useAuth();

    // fetch all
    useEffect(() => {
        if (!token) return;
        const fetchOptions = async () => {
            try {
                setLoadingOptions(true);
                const [driverRes, bodyRes, tireRes, gliderRes] = await Promise.all([
                    axios.get(`${settings.baseApiUrl}/drivers/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get(`${settings.baseApiUrl}/bodies/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get(`${settings.baseApiUrl}/tires/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get(`${settings.baseApiUrl}/gliders/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);

                const extractList = (data, key) => {
                    if (Array.isArray(data)) return data;
                    if (data && Array.isArray(data[key])) return data[key];
                    return [];
                };

                const sortByName = (list) => [...(list || [])].sort((a, b) => (a.name || '').localeCompare(b.name || ''));

                // sort by alphabetical
                const sortedDrivers = sortByName(extractList(driverRes.data, 'drivers'));
                const sortedBodies = sortByName(extractList(bodyRes.data, 'bodies'));
                const sortedTires = sortByName(extractList(tireRes.data, 'tires'));
                const sortedGliders = sortByName(extractList(gliderRes.data, 'gliders'));

                setDrivers(sortedDrivers);
                setBodies(sortedBodies);
                setTires(sortedTires);
                setGliders(sortedGliders);

                if (sortedDrivers.length) setSelectedDriver(sortedDrivers[0].driver_id);
                if (sortedBodies.length) setSelectedBody(sortedBodies[0].body_id);
                if (sortedTires.length) setSelectedTire(sortedTires[0].tire_id);
                if (sortedGliders.length) setSelectedGlider(sortedGliders[0].glider_id);
            } catch (err) {
                setError(err.response?.data?.detail || err.message || 'Failed to load options.');
            } finally {
                setLoadingOptions(false);
            }
        };

        fetchOptions();
    }, [token]);

    // Calculator
    useEffect(() => {
        if (!token || !selectedDriver || !selectedBody || !selectedTire || !selectedGlider) {
            return;
        }

        const fetchCombinationStats = async () => {
            try {
                setLoadingStats(true);
                setError(null);

                const response = await axios.get(`${settings.baseApiUrl}/combinations`, {

                    params: {
                        driver_id: selectedDriver,
                        body_id: selectedBody,
                        tire_id: selectedTire,
                        glider_id: selectedGlider
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setResult(response.data);
            } catch (err) {
                setError(err.response?.data?.detail || err.message || 'Failed to calculate stats.');
            } finally {
                setLoadingStats(false);
            }
        };

        fetchCombinationStats();
    }, [token, selectedDriver, selectedBody, selectedTire, selectedGlider]);

    // images
    const currentDriver = drivers.find(d => String(d.driver_id) === String(selectedDriver));
    const currentBody = bodies.find(b => String(b.body_id) === String(selectedBody));
    const currentTire = tires.find(t => String(t.tire_id) === String(selectedTire));
    const currentGlider = gliders.find(g => String(g.glider_id) === String(selectedGlider));

    // randomize
    const handleRandomize = () => {
        if (!drivers.length || !bodies.length || !tires.length || !gliders.length) {
            return;
        }

        const randomDriver = drivers[Math.floor(Math.random() * drivers.length)];
        const randomBody = bodies[Math.floor(Math.random() * bodies.length)];
        const randomTire = tires[Math.floor(Math.random() * tires.length)];
        const randomGlider = gliders[Math.floor(Math.random() * gliders.length)];

        setSelectedDriver(randomDriver.driver_id);
        setSelectedBody(randomBody.body_id);
        setSelectedTire(randomTire.tire_id);
        setSelectedGlider(randomGlider.glider_id);
    };

    return (
        <>
            <section className="content-box">
                <h2>Build Calculator</h2>
                <hr />
                <br />
                <p>
                    The Build Calculator collects the stats of the selected driver, kart, tire, and glider,
                    and calculates the total stats for the build.
                </p>
            </section>

            <section className="main-content container">
                {error && <div className="error-message">Sorry, an error occurred: {error}</div>}

                {loadingOptions ? (
                    <div className="image-loading">
                        Please wait while calculator options are being loaded
                        <img src={loadingImg} alt="Loading......" />
                    </div>
                ) : (
                    <div className="calculator-grid">
                        {/* Build Selection Controls */}
                        <div className="calculator-card">
                            <div className="calculator-card-header">
                                <h3 className="calculator-title">Select Parts</h3>
                                <button
                                    type="button"
                                    onClick={handleRandomize}
                                    className="calculator-btn-randomize"
                                >
                                    <span>
                                        <img src={randomImg} alt="Random" width={30} />
                                    </span>
                                    Randomize
                                </button>
                            </div>

                            <div className="calculator-form-group">
                                <label>Driver:</label>
                                <select
                                    value={selectedDriver}
                                    onChange={(e) => setSelectedDriver(e.target.value)}
                                    className="calculator-select"
                                >
                                    {drivers.map((d) => (
                                        <option key={d.driver_id} value={d.driver_id}>
                                            {d.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="calculator-form-group">
                                <label>Kart Body:</label>
                                <select
                                    value={selectedBody}
                                    onChange={(e) => setSelectedBody(e.target.value)}
                                    className="calculator-select"
                                >
                                    {bodies.map((b) => (
                                        <option key={b.body_id} value={b.body_id}>
                                            {b.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="calculator-form-group">
                                <label>Tires:</label>
                                <select
                                    value={selectedTire}
                                    onChange={(e) => setSelectedTire(e.target.value)}
                                    className="calculator-select"
                                >
                                    {tires.map((t) => (
                                        <option key={t.tire_id} value={t.tire_id}>
                                            {t.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="calculator-form-group">
                                <label>Glider:</label>
                                <select
                                    value={selectedGlider}
                                    onChange={(e) => setSelectedGlider(e.target.value)}
                                    className="calculator-select"
                                >
                                    {gliders.map((g) => (
                                        <option key={g.glider_id} value={g.glider_id}>
                                            {g.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Build Preview Icons */}
                            <div className="calculator-preview">
                                {currentDriver && (
                                    <div className="calculator-preview-item">
                                        <img
                                            src={`${settings.baseApiUrl}/${settings.characterImageUrl}/${currentDriver.image_file}`}
                                            alt={currentDriver.name}
                                            className="calculator-preview-img"
                                        />
                                        <div className="calculator-preview-label">{currentDriver.name}</div>
                                    </div>
                                )}
                                {currentBody && (
                                    <div className="calculator-preview-item">
                                        <img
                                            src={`${settings.baseApiUrl}/${settings.kartImageURL}/${currentBody.image_file}`}
                                            alt={currentBody.name}
                                            className="calculator-preview-img"
                                        />
                                        <div className="calculator-preview-label">{currentBody.name}</div>
                                    </div>
                                )}
                                {currentTire && (
                                    <div className="calculator-preview-item">
                                        <img
                                            src={`${settings.baseApiUrl}/${settings.kartImageURL}/${currentTire.image_file}`}
                                            alt={currentTire.name}
                                            className="calculator-preview-img"
                                        />
                                        <div className="calculator-preview-label">{currentTire.name}</div>
                                    </div>
                                )}
                                {currentGlider && (
                                    <div className="calculator-preview-item">
                                        <img
                                            src={`${settings.baseApiUrl}/${settings.kartImageURL}/${currentGlider.image_file}`}
                                            alt={currentGlider.name}
                                            className="calculator-preview-img"
                                        />
                                        <div className="calculator-preview-label">{currentGlider.name}</div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Calculated Stats Panel */}
                        <div className="calculator-card">
                            <h3 className="calculator-title-panel">Combined Stats</h3>

                            {loadingStats && (
                                <div className="image-loading">
                                    Calculating stats...
                                    <img src={loadingImg} alt="Loading..." />
                                </div>
                            )}

                            {result && !loadingStats && (
                                <div>
                                    <div className="calculator-build-summary">
                                        <strong>Current Build:</strong> {result.driver} + {result.body} + {result.tire} + {result.glider}
                                    </div>

                                    {Object.entries(result.stats || {}).map(([statName, statData]) => {
                                        const label = statName.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
                                        const percentage = Math.min((statData.value / 10) * 100, 100);

                                        return (
                                            <div key={statName} className="calculator-stat-row">
                                                <div className="calculator-stat-header">
                                                    <span className="calculator-stat-name">{label}</span>
                                                    <span className="calculator-stat-value">
                                                        {statData.value} <span className="calculator-stat-level">(Lvl {statData.level})</span>
                                                    </span>
                                                </div>
                                                <div className="calculator-progress-bar-container">
                                                    <div
                                                        className="calculator-progress-bar-fill"
                                                        style={{
                                                            width: `${percentage}%`
                                                        }}
                                                    />
                                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => (
                                                        <div
                                                            key={lvl}
                                                            className="calculator-stat-divider"
                                                            style={{
                                                                left: `${(lvl / 10) * 100}%`
                                                            }}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </section>
        </>
    );
};

export default Calculator;