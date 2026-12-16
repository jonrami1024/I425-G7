/*
 * Author: Jonathan Ramirez-Molina
 * Date: 12/15/2026
 * File: BuildDelete.jsx
 * Description:
 */

import {useEffect} from "react";
import {useNavigate, useOutletContext} from "react-router-dom";
import useAxios from "/src/hooks/useAxios.jsx";
import "/src/assets/css/build.css";

const BuildDelete = () => {
    const navigate = useNavigate();


    const {build, setSubHeading, setMessage} = useOutletContext();

    const {isLoading, error, success, abort, deleteOne} = useAxios("builds");


    useEffect(() => {
        if (build) {
            setSubHeading("Delete Build: " + build.build_name);
        }
    }, [build, setSubHeading]);

    useEffect(() => {
        if (error) {
            setMessage("Error: " + error);
        }

        if (success) {
            navigate("/builds/", {
                state: {message: "Build has been successfully removed."}
            });
        }
    }, [success, error, navigate, setMessage]);

    // Abort request when component unmounts
    useEffect(() => {
        return () => abort();
    }, [abort]);

    const handleRemove = () => {
        deleteOne(build.build_id);
    };

    const handleCancel = () => {
        setMessage(null);
        navigate("/builds/");
    };

    if (!build) {
        return <p>Loading build information...</p>;
    }

    return (
        <div className="build-delete">
            <h3>Are you sure you want to delete this build?</h3>

            <p><strong>Build Name:</strong> {build.build_name}</p>
            <p><strong>Build ID:</strong> {build.build_id}</p>

            {error && (
                <p className="error-message">{error}</p>
            )}

            <button
                className="button-danger"
                onClick={handleRemove}
                disabled={isLoading}
            >
                {isLoading ? "Removing..." : "Remove"}
            </button>

            <button
                className="build-btn-cancel"
                onClick={handleCancel}
                disabled={isLoading}
            >
                Cancel
            </button>
        </div>
    );
};

export default BuildDelete;
