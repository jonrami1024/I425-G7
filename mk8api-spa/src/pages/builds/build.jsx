/*
Name: Angel Avila
Date: 11/25/26
File: build.jsx
Description:
*/

import {useState, useEffect} from 'react';
import axios from 'axios';
import settings from '/src/config/settings.jsx';
import useAxios from '/src/hooks/useAxios';
import loading from "/src/assets/img/loading.gif";
import "/src/assets/css/build.css"
import {useParams, useOutletContext, Outlet, useNavigate} from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";


const Build = () => {
    const { user, token } = useAuth();
    const isAdmin = user && settings.RoleGroups.Admin.includes(user.role);
    console.log("Current user:", user);
    console.log("User role:", user?.role);
    console.log("Is admin:", isAdmin);
    const [, setSubHeading, , setMessage] = useOutletContext();
    const {buildId} = useParams();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [parts, setParts] = useState({
        driver: null,
        body: null,
        tire: null,
        glider: null
    });
    const [partsLoading, setPartsLoading] = useState(false);

    const {data: build, error, isLoading, abort, get}
        = useAxios("builds");

    useEffect(() => {
        if (buildId) {
            get(buildId);
        }

        // Abort request if component unmounts
        return () => {
            abort();
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [buildId]);

    // Set subheading once build is loaded
    useEffect(() => {
        if (build?.build_name) {
            setSubHeading(build.build_name);
        }

        return () => {
            setSubHeading("All Builds");
        };
    }, [build, setSubHeading]);

    // Fetch creator username for the build
    useEffect(() => {
        if (!buildId) {
            setUsername("");
            return;
        }

        const controller = new AbortController();

        const fetchUser = async () => {
            try {
                const res = await axios.get(`${settings.baseApiUrl}/builds/${buildId}/user`, {
                    headers: token ? { Authorization: `Bearer ${token}` } : {},
                    signal: controller.signal
                });
                if (res.data?.username) {
                    setUsername(res.data.username);
                }
            } catch (err) {
                if (!axios.isCancel(err)) {
                    console.error("Error fetching build user:", err);
                }
            }
        };

        fetchUser();

        return () => {
            controller.abort();
        };
    }, [buildId, token]);

    // Fetch details/images for the parts used in the build
    useEffect(() => {
        if (!build?.driver_id || !build?.body_id || !build?.tire_id || !build?.glider_id) {
            setParts({ driver: null, body: null, tire: null, glider: null });
            return;
        }

        const controller = new AbortController();
        setPartsLoading(true);

        const fetchParts = async () => {
            try {
                const [driverRes, bodyRes, tireRes, gliderRes] = await Promise.all([
                    axios.get(`${settings.baseApiUrl}/drivers/${build.driver_id}`, {
                        headers: { Authorization: `Bearer ${token}` },
                        signal: controller.signal
                    }),
                    axios.get(`${settings.baseApiUrl}/bodies/${build.body_id}`, {
                        headers: { Authorization: `Bearer ${token}` },
                        signal: controller.signal
                    }),
                    axios.get(`${settings.baseApiUrl}/tires/${build.tire_id}`, {
                        headers: { Authorization: `Bearer ${token}` },
                        signal: controller.signal
                    }),
                    axios.get(`${settings.baseApiUrl}/gliders/${build.glider_id}`, {
                        headers: { Authorization: `Bearer ${token}` },
                        signal: controller.signal
                    })
                ]);

                setParts({
                    driver: driverRes.data,
                    body: bodyRes.data,
                    tire: tireRes.data,
                    glider: gliderRes.data
                });
            } catch (err) {
                if (!axios.isCancel(err)) {
                    console.error("Error fetching build parts:", err);
                }
            } finally {
                setPartsLoading(false);
            }
        };

        fetchParts();

        return () => {
            controller.abort();
        };
    }, [build, token]);

    return (
        <>
            {error && <div className="error-message">Sorry, the data could not be loaded: {error}</div>}
            {isLoading &&
                <div className="image-loading">
                    Please wait while data is being loaded
                    <img src={loading} alt="Loading......"/>
                </div>}

            {build && <div className="build-details">
                <div className="build-info">
                    <div>
                        {isAdmin && (
                            <>
                                <button
                                    className="build-btn-submit"
                                    onClick={() => navigate(`/builds/${buildId}/edit`)}
                                >
                                    Edit Build
                                </button>

                                <button
                                    className="button-danger"
                                    onClick={() => navigate(`/builds/${buildId}/delete`)}
                                >
                                    Delete Build
                                </button>
                            </>
                        )}
                    </div>
                    <div><strong>Name:</strong> {build.build_name}</div>
                    <div><strong>Build ID:</strong> {build.build_id}</div>
                    <div><strong>Username:</strong> {username || "Loading..."}</div>
                    <div><strong>Driver ID:</strong> {build.driver_id}</div>
                    <div><strong>Body ID:</strong> {build.body_id}</div>
                    <div><strong>Tire ID:</strong> {build.tire_id}</div>
                    <div><strong>Glider ID:</strong> {build.glider_id}</div>
                </div>

                <div className="build-parts-images">
                    {partsLoading && (
                        <div className="image-loading">
                            <img src={loading} alt="Loading parts..."/>
                        </div>
                    )}
                    {!partsLoading && (
                        <>
                            {parts.driver && (
                                <div className="build-part-item">
                                    <img
                                        src={`${settings.baseApiUrl}/${settings.characterImageUrl}/${parts.driver.image_file}`}
                                        alt={parts.driver.name}
                                        className="build-part-img"
                                    />
                                    <div className="build-part-name">{parts.driver.name}</div>
                                </div>
                            )}
                            {parts.body && (
                                <div className="build-part-item">
                                    <img
                                        src={`${settings.baseApiUrl}/${settings.kartImageURL}/${parts.body.image_file}`}
                                        alt={parts.body.name}
                                        className="build-part-img"
                                    />
                                    <div className="build-part-name">{parts.body.name}</div>
                                </div>
                            )}
                            {parts.tire && (
                                <div className="build-part-item">
                                    <img
                                        src={`${settings.baseApiUrl}/${settings.kartImageURL}/${parts.tire.image_file}`}
                                        alt={parts.tire.name}
                                        className="build-part-img"
                                    />
                                    <div className="build-part-name">{parts.tire.name}</div>
                                </div>
                            )}
                            {parts.glider && (
                                <div className="build-part-item">
                                    <img
                                        src={`${settings.baseApiUrl}/${settings.kartImageURL}/${parts.glider.image_file}`}
                                        alt={parts.glider.name}
                                        className="build-part-img"
                                    />
                                    <div className="build-part-name">{parts.glider.name}</div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>}

            {build && <div className="build-stats">
                <Outlet context={{build, setSubHeading, setMessage}}/>
            </div>}
        </>
    );
};

export default Build;