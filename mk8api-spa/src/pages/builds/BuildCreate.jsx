
/**
 * Author: Jonathan Ramirez-Molina
 * Date: 12/15/2026
 * File: BuildCreate.jsx
 * Description: Create new build
 */

import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";
import settings from "/src/config/settings.jsx";
import useAxios from "/src/hooks/useAxios.jsx";
import "/src/assets/css/build.css";
import { useAuth } from "/src/hooks/useAuth.jsx";

const BuildCreate = () => {
    const navigate = useNavigate();
    const outletContext = useOutletContext();
    const setSubHeading = outletContext ? outletContext[1] : null;
    const [message, setMessage] = useState(null);

    const { user, token } = useAuth();

    const [drivers, setDrivers] = useState([]);
    const [bodies, setBodies] = useState([]);
    const [tires, setTires] = useState([]);
    const [gliders, setGliders] = useState([]);


    const [formData, setFormData] = useState({
        driver_id: "",
        body_id: "",
        tire_id: "",
        glider_id: "",
        build_name: "",
    });

    const { error, success, abort, create } = useAxios("builds");

    // Set subheading when mounting
    useEffect(() => {
        if (setSubHeading) {
            setSubHeading("Create New Build");
        }
        return () => {
            if (setSubHeading) {
                setSubHeading("All Builds");
            }
        };
    }, [setSubHeading]);

    // Fetch dropdown options for parts
    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const [driverRes, bodyRes, tireRes, gliderRes] = await Promise.all([
                    axios.get(`${settings.baseApiUrl}/drivers/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get(`${settings.baseApiUrl}/bodies/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get(`${settings.baseApiUrl}/tires/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get(`${settings.baseApiUrl}/gliders/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);

                const extractList = (data, key) => {
                    if (Array.isArray(data)) return data;
                    if (data && Array.isArray(data[key])) return data[key];
                    return [];
                };

                const sortByName = (list) => [...(list || [])].sort((a, b) => (a.name || "").localeCompare(b.name || ""));

                setDrivers(sortByName(extractList(driverRes.data, "drivers")));
                setBodies(sortByName(extractList(bodyRes.data, "bodies")));
                setTires(sortByName(extractList(tireRes.data, "tires")));
                setGliders(sortByName(extractList(gliderRes.data, "gliders")));
            } catch (err) {
                setMessage("Failed to load parts options: " + (err.response?.data?.detail || err.message));
            }
        };

        if (!token) return;
        fetchOptions();
        }, [token]);

    // Handle errors and successful creation
    useEffect(() => {
        if (error) {
            setMessage("Error: " + error);
        } else if (success) {
            navigate("/builds/", {
                state: { message: "Build has been successfully created." }
            });
        }

        // Abort request if component unmounts
        return () => abort();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [success, error]);

    // Update form data whenever there is a change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: name === "driver_id" ||
                    name === "body_id" ||
                    name === "tire_id" ||
                    name === "glider_id"
                ? (value === "" ? "" : parseInt(value))
                : value
        }));
    };

    // Handle the submit event
    const handleSubmit = (e) => {
        e.preventDefault();

        // more troubleshooting
        console.log("Submit clicked");
        console.log("Current user:", user);
        console.log("Form data:", formData);

        if (!user?.user_id) {
            setMessage("Unable to identify the logged-in user.");
            return;
        }

        create({
            ...formData,
            user_id: user.user_id
        });
    };

    // Handle the cancel event
    const handleCancel = () => {
        setMessage(null);
        navigate("/builds/");
    };


    return (
        <div className="build-form-card">
            <h2 className="build-form-title">Create New Build</h2>

            {message && <div className="error-message">{message}</div>}

            <form onSubmit={handleSubmit}>
                {/*<div className="build-form-group">*/}
                {/*    <label>User ID:</label>*/}
                {/*    <input*/}
                {/*        type="number"*/}
                {/*        name="user_id"*/}
                {/*        className="build-form-input"*/}
                {/*        placeholder="Enter User ID"*/}
                {/*        value={formData.user_id}*/}
                {/*        onChange={handleChange}*/}
                {/*        required*/}
                {/*    />*/}
                {/*</div>*/}

                <div className="build-form-group">
                    <label>Build Name:</label>
                    <input
                        type="text"
                        name="build_name"
                        className="build-form-input"
                        placeholder="Enter Build Name"
                        value={formData.build_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="build-form-group">
                    <label>Driver:</label>
                    <select
                        name="driver_id"
                        className="build-form-select"
                        value={formData.driver_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Driver --</option>
                        {drivers.map((d) => (
                            <option key={d.driver_id} value={d.driver_id}>
                                {d.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="build-form-group">
                    <label>Body:</label>
                    <select
                        name="body_id"
                        className="build-form-select"
                        value={formData.body_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Body --</option>
                        {bodies.map((b) => (
                            <option key={b.body_id} value={b.body_id}>
                                {b.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="build-form-group">
                    <label>Tires:</label>
                    <select
                        name="tire_id"
                        className="build-form-select"
                        value={formData.tire_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Tires --</option>
                        {tires.map((t) => (
                            <option key={t.tire_id} value={t.tire_id}>
                                {t.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="build-form-group">
                    <label>Glider:</label>
                    <select
                        name="glider_id"
                        className="build-form-select"
                        value={formData.glider_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Glider --</option>
                        {gliders.map((g) => (
                            <option key={g.glider_id} value={g.glider_id}>
                                {g.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="build-form-buttons">
                    <button type="submit" className="build-btn-submit">
                        Submit
                    </button>

                    <button type="button" className="build-btn-cancel" onClick={handleCancel}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BuildCreate;
