/*
 * Author: Jonathan Ramirez-Molina
 * Date: 11/24/2026
 * File: Builds.jsx
 * Description:
 */

import {useState, useEffect} from 'react';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/build.css";
import {NavLink, Outlet, useLocation, useSearchParams, useNavigate} from "react-router-dom";
import Pagination from "./pagination.jsx";

const Builds = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [subHeading, setSubHeading] = useState("All Builds");
    const [message, setMessage] = useState(location.state?.message || null);
    const [searchParams, setSearchParams] = useSearchParams();

    const {data, error, isLoading, abort, getAll} = useAxios('builds');
    const {meta, builds=[]} = data ?? {};

    useEffect(() => {

        // Set message if redirected after editing, creating, or deleting
        if (location.state?.message) {
            setMessage(location.state.message);

            // Clear the navigation state so the message doesn't reappear
            navigate(location.pathname + location.search, {
                replace: true,
                state: null
            });
        }

        if (!searchParams.get("limit") || !searchParams.get("offset")) {
            setSearchParams({
                limit: 10,
                offset: 0,
                sort: searchParams.get("sort") || "build_id"
            });

            return;
        }

        const params = Object.fromEntries(searchParams.entries());
        getAll(params);

        // Reset subheading on the main Builds page
        if (location.pathname === '/builds/' || location.pathname === '/builds') {
            setSubHeading("All Builds");
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname, location.search]);

    // Handle the Create action
    const handleCreate = () => {
        navigate("/builds/new");
    };

    return (
        <>
            <section className="content-box">
                <h2>Builds</h2>
                <hr/>
                <br/>
                <p>
                    Community made builds
                </p>
            </section>

            <section>
                <br/>
                <div className="sub-heading">
                    <div className="container">{subHeading}</div>
                </div>

                <div className="main-content container">

                    {message && (
                        <div className="success-message">
                            {message}
                        </div>
                    )}

                    {error && <div className="error-message">
                        Sorry, the data could not be loaded: {error}
                    </div>}

                    {isLoading &&
                        <div className="image-loading">
                            Please wait while data is being loaded
                            <img src={loading} alt="Loading......"/>
                        </div>
                    }

                    {data && <div className="build-container">
                        <div className="build-list">
                            {builds.map((build) => (
                                <NavLink
                                    key={build.build_id}
                                    to={`/builds/${build.build_id}${location.search}`}
                                    className={({isActive}) =>
                                        isActive ? "active" : ""
                                    }
                                >
                                    <span>&nbsp;</span>
                                    <div>{build.build_name}</div>
                                </NavLink>
                            ))}
                        </div>

                        <div className="build-item">
                            <Outlet context={[subHeading, setSubHeading]} />
                        </div>
                    </div>}

                    {meta && <Pagination meta={meta}/>}

                    <div>
                        <button className="button-create" onClick={handleCreate}>
                            Create Build
                        </button>
                    </div>

                </div>
            </section>
        </>
    );
};

export default Builds;