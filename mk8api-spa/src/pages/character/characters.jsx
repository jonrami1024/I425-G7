/*
 * Author: Jonathan Ramirez-Molina
 * Date: 11/24/2026
 * File: Characters.jsx
 * Description:
 */

import {useState, useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/character.css";
import {Link, Outlet, useParams, useSearchParams, useLocation} from "react-router-dom";
import settings from "../../config/settings.jsx";
import Pagination from "./pagination.jsx";

const Characters = () => {
    const [subHeading, setSubHeading] = useState("All Characters");
    const {driverId} = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const location = useLocation();

    const {data, error, isLoading, abort, getAll} = useAxios('drivers');

    // Extract the API response
    const {meta, drivers: characters = []} = data ?? {};

    useEffect(() => {

    // Get pagination parameters from the URL
    const params = Object.fromEntries(searchParams.entries());

    // If no parameters exist, the API returns all characters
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
                <h2>Characters</h2>
                <hr/>
                <br/>
                <p>
                    There are 50 playable characters in Mario Kart 8 Deluxe, each with their own unique stats that
                    affect their performance on the track. <br/>
                    These stats include speed, acceleration, weight, handling, traction, and mini-turbo (hidden in
                    game). <br/>
                    The stats are divided into three categories: Small, Medium, and Large. Each category has its own
                    strengths and weaknesses. <br/>
                    For example small character have lower speed but higher handling and acceleration, while larger
                    characters have higher speed but lower handling and acceleration. <br/>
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

                    {driverId ? (
                        <div className="character-container">
                            <div className="character-item">
                                <Outlet context={[subHeading, setSubHeading]}/>
                            </div>
                        </div>
                    ) : (
                        data && (
                            <div className="character-grid">
                                {characters.map((character) => (
                                    <Link
                                        key={character.driver_id}
                                        to={`/characters/${character.driver_id}${location.search}`}
                                        className="character-card"
                                    >
                                        <div className="character-card-img">
                                            <img
                                                src={`${settings.baseApiUrl}/${settings.characterImageUrl}/${character.image_file}`}
                                                alt={character.name}
                                            />
                                        </div>
                                        <div className="character-card-name">
                                            {character.name}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )
                    )}

                    {meta && !driverId && <Pagination meta={meta}/>}

                </div>
            </section>
        </>
    );
};

export default Characters;
