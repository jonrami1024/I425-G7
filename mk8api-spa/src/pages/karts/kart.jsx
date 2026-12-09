/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: karts.jsx
 * Description:
 */

import {useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/character.css"
import settings from '/src/config/settings.jsx';
import {useParams, Link, useOutletContext, Outlet} from "react-router-dom";

import React from 'react';

const Kart = () => {
    const [, setSubHeading] = useOutletContext();
    const {kartId} = useParams();

    const {data: kart, error, isLoading, abort, get}
        = useAxios("bodies");

    useEffect(() => {
        if (kartId) {
            get(kartId);
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [kartId]);

    // Set subheading once kart is loaded
    useEffect(() => {
        if (kart?.name) {
            setSubHeading(kart.name);
        }

        return () => {
            setSubHeading("All karts");
        };
    }, [kart, setSubHeading]);

    return (
        <>
            <div className="back-nav">
                <Link to="/karts" className="back-button">&larr; Back to Karts</Link>
            </div>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {kart && <div className="character-details">
                <div className="character-photo">
                    <img src={`${settings.baseApiUrl}/${settings.kartImageURL}/${kart.image_file}`}
                         alt={kart.name}/>
                </div>

                <div className="character-info">
                    <div><strong>Name:</strong> {kart.name}</div>
                    <div><strong>Body ID:</strong> {kart.body_id}</div>
                    <div><strong>Stats</strong>:
                        <Link to={`stats`}>
                            <span>&nbsp;</span>Click here to view Karts's stats
                        </Link>
                    </div>
                    <div><strong>Builds</strong>:
                        <Link to={`builds`}>
                            <span>&nbsp;</span>Click here to view builds that use this Kart
                        </Link>
                    </div>
                </div>
            </div>}

            {kart && <div className="character-stats">
                <Outlet/>
            </div>}
        </>
    );
};

export default Kart;