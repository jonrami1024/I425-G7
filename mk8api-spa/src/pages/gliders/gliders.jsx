/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: gliders.jsx
 * Description:
 */

import React from 'react';
import {useState, useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/character.css"
import {Link, Outlet, useParams, useSearchParams, useLocation} from "react-router-dom";
import settings from "../../config/settings.jsx";
import Pagination from "./pagination.jsx";

const Gliders = () => {
    const [subHeading, setSubHeading] = useState("All Gliders");
    const {gliderId} = useParams();

    const [searchParams] = useSearchParams();
    const location = useLocation();

    const {data, error, isLoading, abort, getAll} = useAxios('gliders');
    const {meta, gliders = []} = data ?? {};

    useEffect(() => {
        const params = Object.fromEntries(searchParams.entries());

        if (Object.keys(params).length === 0) {
            getAll();
        } else {
            getAll(params);
        }

        return () => {
            abort();
        };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname, location.search]);

    return (
        <>
            <section className="content-box">
                <h2>Gliders</h2>
                <hr/>
                <br/>
                <p>
                    There are 15 gliders in Mario Kart 8 Deluxe, each with their own unique stats that affect their
                    performance on the track. <br/>
                    These stats include speed, acceleration, weight, handling, traction, and mini-turbo (hidden in
                    game). <br/>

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
                    {gliderId ? (
                        <div className="character-container">
                            <div className="character-item">
                                <Outlet context={[subHeading, setSubHeading]} />
                            </div>
                        </div>
                    ) : (
                        gliders && (
                            <div className="character-grid">
                                {gliders.map((gliders) => (
                                    <Link
                                        key={gliders.glider_id}
                                        to={`/gliders/${gliders.glider_id}`}
                                        className="character-card"
                                    >
                                        <div className="character-card-img">
                                            <img
                                                src={`${settings.baseApiUrl}/${settings.kartImageURL}/${gliders.image_file}`}
                                                alt={gliders.name}
                                            />
                                        </div>
                                        <div className="character-card-name">{gliders.name}</div>
                                    </Link>
                                ))}
                            </div>
                        )
                    )}
                    {meta && !gliderId && <Pagination meta={meta} />}
                </div>
            </section>

        </>
    );
};

export default Gliders;