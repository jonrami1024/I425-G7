/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/9/2026
 * File: KartBuilds.jsx
 * Description:
 */
import {useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import {useParams, Link} from "react-router-dom";
import "/src/assets/css/character.css"

const KartBuilds = () => {
    const {kartId} = useParams();

    const {data: builds, error, isLoading, abort, get} = useAxios("bodies");

    useEffect(() => {
        if (kartId) {
            get(`${kartId}/builds`)
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [kartId]);

    return (
        <>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {builds && <div className="character-builds">
                <h3>Builds That Use This Kart</h3>

                {builds.length === 0 &&
                    <p>No saved builds use this kart yet.</p>}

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

export default KartBuilds;