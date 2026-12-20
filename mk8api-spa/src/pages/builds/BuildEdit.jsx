
/*
 * Author: Jonathan Ramirez-Molina
 * Date: 12/15/2026
 * File: BuildEdit.jsx
 * Description: Edit an existing build
 */

import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";
import settings from "/src/config/settings.jsx";
import useAxios from "/src/hooks/useAxios.jsx";
import { useAuth } from "/src/hooks/useAuth.jsx";
import "/src/assets/css/build.css";

const BuildEdit = () => {

    const { token } = useAuth();

    const navigate = useNavigate();
    const { build, setSubHeading } = useOutletContext();

    console.log("Build being edited:", build);

    const [message, setMessage] = useState(null);

    const [drivers, setDrivers] = useState([]);
    const [bodies, setBodies] = useState([]);
    const [tires, setTires] = useState([]);
    const [gliders, setGliders] = useState([]);

    const [formData, setFormData] = useState({
        build_id: build.build_id,
        user_id: build.user_id,
        driver_id: build.driver_id,
        body_id: build.body_id,
        tire_id: build.tire_id,
        glider_id: build.glider_id,
        build_name: build.build_name
    });

    const { error, success, abort, update } = useAxios("builds");

    // Update subheading
    useEffect(() => {
        setSubHeading("Edit Build: " + build.build_name);

        return () => {
            setSubHeading(build.build_name);
        };
    }, [build, setSubHeading]);

    // Fetch parts options
    useEffect(() => {
        if (!token) return;

        const fetchOptions = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                const [driverRes, bodyRes, tireRes, gliderRes] =
                    await Promise.all([
                        axios.get(`${settings.baseApiUrl}/drivers/`, config),
                        axios.get(`${settings.baseApiUrl}/bodies/`, config),
                        axios.get(`${settings.baseApiUrl}/tires/`, config),
                        axios.get(`${settings.baseApiUrl}/gliders/`, config)
                    ]);

                const extractList = (data, key) => {
                    if (Array.isArray(data)) return data;
                    if (data && Array.isArray(data[key])) return data[key];
                    return [];
                };

                const sortByName = (list) =>
                    [...(list || [])].sort((a, b) =>
                        (a.name || "").localeCompare(b.name || "")
                    );

                setDrivers(sortByName(extractList(driverRes.data, "drivers")));
                setBodies(sortByName(extractList(bodyRes.data, "bodies")));
                setTires(sortByName(extractList(tireRes.data, "tires")));
                setGliders(sortByName(extractList(gliderRes.data, "gliders")));

            } catch (err) {
                setMessage(
                    "Failed to load parts options: " +
                    (err.response?.data?.detail || err.message)
                );
            }
        };

        fetchOptions();
    }, [token]);

    // Error and success handling
    useEffect(() => {
        if (error) {
            setMessage("Error: " + error);
        } else if (success) {
            navigate(`/builds/${build.build_id}`, {
                state: {
                    message: "Build has been successfully updated."
                }
            });
        }

        return () => abort();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [success, error]);

    // Handle form changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]:
                name === "driver_id" ||
                name === "body_id" ||
                name === "tire_id" ||
                name === "glider_id"
                    ? (value === "" ? "" : parseInt(value))
                    : value
        }));
    };

    // Save build
    const handleSave = () => {
        update(formData);
    };

    // Cancel editing
    const handleCancel = () => {
        setMessage(null);
        navigate(`/builds/${build.build_id}`);
    };

    return (
        <div className="build-form-card">
            <h2 className="build-form-title">Edit Build</h2>

            {message && (
                <div className="error-message">{message}</div>
            )}

            <form onSubmit={(e) => {
                e.preventDefault();
                handleSave();
            }}>

                <div className="build-form-group">
                    <label>Build ID:</label>
                    <input
                        type="text"
                        className="build-form-input"
                        value={formData.build_id}
                        readOnly
                    />
                </div>

                <div className="build-form-group">
                    <label>Build Name:</label>
                    <input
                        type="text"
                        name="build_name"
                        className="build-form-input"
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
                        Save
                    </button>

                    <button
                        type="button"
                        className="build-btn-cancel"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    );
};

export default BuildEdit;
