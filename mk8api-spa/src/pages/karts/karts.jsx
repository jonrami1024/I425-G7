/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: karts.jsx
 * Description:
 */

import React from 'react';
import {useState, useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/character.css"
import {Link, Outlet, useParams} from "react-router-dom";
import settings from "../../config/settings.jsx";


const Karts = () => {
    const [subHeading, setSubHeading] = useState("All Karts");
    const {kartId} = useParams();

    const { data: karts, error, isLoading, abort, getAll } = useAxios('bodies');

    useEffect(() => {
        getAll();

        // Abort request if component unmounts
        return () => {
            abort();
        };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            <section className="content-box">
                <h2>Karts</h2>
                <hr/>
                <br/>
                <p>
                    There are 41 karts in Mario Kart 8 Deluxe, each with their own unique stats that affect their
                    performance on the track. <br/>
                    These stats include speed, acceleration, weight, handling, traction, and mini-turbo (hidden in
                    game). <br/>
                    Vehicle types are also controlled differently, with bikes having more sharper drifts mechanic than
                    karts.
                </p>
            </section>
            <section>
                <br/>
                <div className="sub-heading">
                    <div className="container">{subHeading}</div>
                </div>
                <div className="main-content container">
                    {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
                    {isLoading &&
                        <div className="image-loading">
                            Please wait while data is being loaded
                            <img src={loading} alt="Loading......"/>
                        </div>}
                    {/* Made it grid view since the list is so long */}
                    {kartId ? (
                        <div className="character-container">
                            <div className="character-item">
                                <Outlet context={[subHeading, setSubHeading]} />
                            </div>
                        </div>
                    ) : (
                        karts && (
                            <div className="character-grid">
                                {karts.map((kart) => (
                                    <Link
                                        key={kart.body_id}
                                        to={`/karts/${kart.body_id}`}
                                        className="character-card"
                                    >
                                        <div className="character-card-img">
                                            <img
                                                src={`${settings.baseApiUrl}/${settings.kartImageURL}/${kart.image_file}`}
                                                alt={kart.name}
                                            />
                                        </div>
                                        <div className="character-card-name">{kart.name}</div>
                                    </Link>
                                ))}
                            </div>
                        )
                    )}
                </div>
            </section>

        </>
    );
};

export default Karts;