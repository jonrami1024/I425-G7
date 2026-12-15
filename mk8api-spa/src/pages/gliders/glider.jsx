/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: glider.jsx
 * Description:
 */

import React from 'react';
import {useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/character.css"
import settings from '/src/config/settings.jsx';
import {useParams, Link, useOutletContext, Outlet} from "react-router-dom";

const Glider = () => {
    const [, setSubHeading] = useOutletContext();
    const {gliderId} = useParams();

    const {data: glider, error, isLoading, abort, get}
        = useAxios("gliders");

    useEffect(() => {
        if (gliderId) {
            get(gliderId);
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gliderId]);

    // Set subheading once glider is loaded
    useEffect(() => {
        if (glider?.name) {
            setSubHeading(glider.name);
        }

        return () => {
            setSubHeading("All Gliders");
        };
    }, [glider, setSubHeading]);

    return (
        <>
            <div className="back-nav">
                <Link to="/gliders" className="back-button">&larr; Back to Gliders</Link>
            </div>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {glider && <div className="character-details">
                <div className="character-photo">
                    <img src={`${settings.baseApiUrl}/${settings.kartImageURL}/${glider.image_file}`}
                         alt={glider.name}/>
                </div>

                <div className="character-info">
                    <div><strong>Name:</strong> {glider.name}</div>
                    <div><strong>Glider ID:</strong> {glider.glider_id}</div>
                    <div><strong>Stats</strong>:
                        <Link to={`stats`}>
                            <span>&nbsp;</span>Click here to view glider's stats
                        </Link>
                    </div>
                    <div><strong>Builds</strong>:
                        <Link to={`builds`}>
                            <span>&nbsp;</span>Click here to view builds that use this Glider
                        </Link>
                    </div>
                </div>
            </div>}

            {glider && <div className="character-stats">
                <Outlet/>
            </div>}
        </>
    );
};

export default Glider;