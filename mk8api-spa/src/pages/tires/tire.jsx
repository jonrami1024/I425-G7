/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: tire.jsx
 * Description:
 */

import React from 'react';
import {useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/character.css"
import settings from '/src/config/settings.jsx';
import {useParams, Link, useOutletContext, Outlet} from "react-router-dom";

const Tire = () => {
    const [, setSubHeading] = useOutletContext();
    const {tireId} = useParams();

    const {data: tire, error, isLoading, abort, get}
        = useAxios("tires");

    useEffect(() => {
        if (tireId) {
            get(tireId);
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tireId]);

    // Set subheading once tire is loaded
    useEffect(() => {
        if (tire?.name) {
            setSubHeading(tire.name);
        }

        return () => {
            setSubHeading("All Tires");
        };
    }, [tire, setSubHeading]);

    return (
        <>
            <div className="back-nav">
                <Link to="/tires" className="back-button">&larr; Back to tires</Link>
            </div>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {tire && <div className="character-details">
                <div className="character-photo">
                    <img src={`${settings.baseApiUrl}/${settings.kartImageURL}/${tire.image_file}`}
                         alt={tire.name}/>
                </div>

                <div className="character-info">
                    <div><strong>Name:</strong> {tire.name}</div>
                    <div><strong>Tire ID:</strong> {tire.tire_id}</div>
                    <div><strong>Stats</strong>:
                        <Link to={`stats`}>
                            <span>&nbsp;</span>Click here to view tire's stats
                        </Link>
                    </div>
                    <div><strong>Builds</strong>:
                        <Link to={`builds`}>
                            <span>&nbsp;</span>Click here to view builds that use this tire
                        </Link>
                    </div>
                </div>
            </div>}

            {tire && <div className="character-stats">
                <Outlet/>
            </div>}
        </>
    );
};

export default Tire;