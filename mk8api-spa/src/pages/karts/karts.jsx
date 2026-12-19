/*
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: karts.jsx
 * Description:
 */

import {useState, useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/character.css";
import {
    Link,
    Outlet,
    useParams,
    useSearchParams,
    useLocation
} from "react-router-dom";
import settings from "../../config/settings.jsx";
import Pagination from "./pagination.jsx";

const Karts = () => {
    const [subHeading, setSubHeading] = useState("All Karts");
    const {kartId} = useParams();

    const [searchParams] = useSearchParams();
    const location = useLocation();

    const {data, error, isLoading, abort, getAll} = useAxios('bodies');

    // Extract the API response
    const {meta, bodies: karts = []} = data ?? {};

    useEffect(() => {

        // Get pagination parameters from the URL
        const params = Object.fromEntries(searchParams.entries());

        // No parameters means show all karts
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

                    {error && (
                        <div className="error-message">
                            Sorry, the data could not be loaded: {error}
                        </div>
                    )}

                    {isLoading && (
                        <div className="image-loading">
                            Please wait while data is being loaded
                            <img src={loading} alt="Loading......"/>
                        </div>
                    )}

                    {kartId ? (
                        <div className="character-container">
                            <div className="character-item">
                                <Outlet context={[subHeading, setSubHeading]}/>
                            </div>
                        </div>
                    ) : (
                        data && (
                            <div className="character-grid">
                                {karts.map((kart) => (
                                    <Link
                                        key={kart.body_id}
                                        to={`/karts/${kart.body_id}${location.search}`}
                                        className="character-card"
                                    >
                                        <div className="character-card-img">
                                            <img
                                                src={`${settings.baseApiUrl}/${settings.kartImageURL}/${kart.image_file}`}
                                                alt={kart.name}
                                            />
                                        </div>

                                        <div className="character-card-name">
                                            {kart.name}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )
                    )}

                    {meta && !kartId && <Pagination meta={meta}/>}

                </div>
            </section>
        </>
    );
};

export default Karts;
