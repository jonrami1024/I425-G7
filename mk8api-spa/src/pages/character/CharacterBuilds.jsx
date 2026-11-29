/*
Author: Daniel Shin
Date: 11/29/2026
File: CharacterBuilds.jsx
Description: list the saved builds that use a character (GET /drivers/{driver_id}/builds)
*/

import {useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import {useParams, Link} from "react-router-dom";
import "/src/assets/css/character.css"

const CharacterBuilds = () => {

    const {driverId} = useParams();

    const {data: builds, error, isLoading, abort, get} = useAxios("drivers");

    useEffect(() => {
        if (driverId) {
            get(`${driverId}/builds`)
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [driverId]);

    return (
        <>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {builds && <div className="character-builds">
                <h3>Builds That Use This Character</h3>

                {builds.length === 0 &&
                    <p>No saved builds use this character yet.</p>}

                {builds.length > 0 && <table className="character-builds-table">
                    <thead>
                    <tr>
                        <th>Build</th>
                        <th>Build ID</th>
                        <th>User ID</th>
                    </tr>
                    </thead>
                    <tbody>
                    {builds.map((build) => (
                        <tr key={build.build_id}>
                            <td><Link to={`/builds/${build.build_id}`}>{build.build_name}</Link></td>
                            <td>{build.build_id}</td>
                            <td>{build.user_id}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>}
            </div>}
        </>
    );
};

export default CharacterBuilds;
