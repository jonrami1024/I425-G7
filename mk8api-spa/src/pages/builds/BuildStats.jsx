/*
Name: Angel Avila
Date: 11/25/26
File: buildstats.jsx
Description:
*/

import {useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import {useParams} from "react-router-dom";
import "/src/assets/css/build.css";
import "/src/assets/css/calculator.css";

const BuildStats = () => {

    const {buildId} = useParams();

    const {data: stats, error, isLoading, abort, get} = useAxios("builds");

    useEffect(() => {
        if (buildId) {
            get(`${buildId}/stats`)
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [buildId]);

    const statFields = stats?.stats ? [
        { label: "Speed", data: stats.stats.speed },
        { label: "Acceleration", data: stats.stats.acceleration },
        { label: "Weight", data: stats.stats.weight },
        { label: "Handling", data: stats.stats.handling },
        { label: "Traction", data: stats.stats.traction },
        { label: "Mini-Turbo", data: stats.stats.mini_turbo },
        { label: "Invincibility", data: stats.stats.invincibility },
    ] : [];

    return (
        <>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {stats && <div className="build-stats">
                <h3>Build Parts</h3>

                {stats.parts && (
                    <>
                        <div><strong>Character:</strong> {stats.parts.driver}</div>
                        <div><strong>Body:</strong> {stats.parts.body}</div>
                        <div><strong>Tires:</strong> {stats.parts.tire}</div>
                        <div><strong>Glider:</strong> {stats.parts.glider}</div>
                    </>
                )}

                <br />
                <h3>Build Stats</h3>

                {statFields.map(({ label, data }) => {
                    const val = typeof data === 'object' && data !== null ? data.value : data;
                    const lvl = typeof data === 'object' && data !== null ? data.level : undefined;
                    const percentage = Math.max(0, Math.min(((val ?? 0) / 10) * 100, 100));

                    return (
                        <div key={label} className="calculator-stat-row">
                            <div className="calculator-stat-header">
                                <span className="calculator-stat-name">{label}</span>
                                <span className="calculator-stat-value">
                                    {val} {lvl !== undefined && <span className="calculator-stat-level">(Lvl {lvl})</span>}
                                </span>
                            </div>
                            <div className="calculator-progress-bar-container">
                                <div
                                    className="calculator-progress-bar-fill"
                                    style={{
                                        width: `${percentage}%`
                                    }}
                                />
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((level) => (
                                    <div
                                        key={level}
                                        className="calculator-stat-divider"
                                        style={{
                                            left: `${(level / 10) * 100}%`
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

export default BuildStats;