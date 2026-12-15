/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: GliderStats.jsx
 * Description:
 */

import {useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import {useParams} from "react-router-dom";
import "/src/assets/css/character.css"
import "/src/assets/css/calculator.css"

const GliderStats = () => {

    const {gliderId} = useParams();

    const {data: stats, error, isLoading, abort, get} = useAxios("gliders");

    useEffect(() => {
        if (gliderId) {
            get(`${gliderId}`)
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gliderId]);

    const statFields = stats ? [
        { label: "Speed", value: stats.speed },
        { label: "Acceleration", value: stats.acceleration },
        { label: "Weight", value: stats.weight },
        { label: "Handling", value: stats.handling },
        { label: "Traction", value: stats.traction },
        { label: "Mini-Turbo", value: stats.mini_turbo },
        { label: "Invincibility", value: stats.invincibility },
    ] : [];

    return (
        <>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {stats && <div className="character-stats">
                {/*chart style*/}
                <h3>Glider Stats</h3>

                {stats.label && <div><strong>Group:</strong> {stats.label}</div>}
                {stats.size && <div><strong>Size:</strong> {stats.size}</div>}

                {statFields.map(({ label, value }) => {
                    const percentage = Math.max(0, Math.min(((value ?? 0) / 10) * 100, 100));
                    return (
                        <div key={label} className="calculator-stat-row">
                            <div className="calculator-stat-header">
                                <span className="calculator-stat-name">{label}</span>
                                <span className="calculator-stat-value">{value}</span>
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
            </div>}
        </>
    );
};

export default GliderStats;
