/*
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: pagination.jsx
 * Description:
 */

import {Link, useNavigate, useLocation} from "react-router-dom";

const Pagination = ({meta}) => {
    const navigate = useNavigate();
    const location = useLocation();

    const resource = location.pathname.split("/")[1];

    const sortOptions = {
        characters: [
            {value: "driver_id", label: "Character ID Ascending"},
            {value: "-driver_id", label: "Character ID Descending"},
            {value: "name", label: "Name A-Z"},
            {value: "-name", label: "Name Z-A"}
        ],
        karts: [
            {value: "body_id", label: "Kart ID Ascending"},
            {value: "-body_id", label: "Kart ID Descending"},
            {value: "name", label: "Name A-Z"},
            {value: "-name", label: "Name Z-A"}
        ],
        tires: [
            {value: "tire_id", label: "Tire ID Ascending"},
            {value: "-tire_id", label: "Tire ID Descending"},
            {value: "name", label: "Name A-Z"},
            {value: "-name", label: "Name Z-A"}
        ],
        gliders: [
            {value: "glider_id", label: "Glider ID Ascending"},
            {value: "-glider_id", label: "Glider ID Descending"},
            {value: "name", label: "Name A-Z"},
            {value: "-name", label: "Name Z-A"}
        ]
    };

    const {
        limit,
        total_pages: totalPages,
        current_page: currentPage,
        next_page,
        previous_page,
        sort
    } = meta;

    const makePageUrl = (page) => {
        const selectedPage = page && page > 0 ? page : 1;
        const offset = (selectedPage - 1) * limit;

        let url = `/${resource}?limit=${limit}&offset=${offset}`;

        if (sort) url += `&sort=${sort}`;

        return url;
    };

    const handleLimitChange = (e) => {
        const selectedLimit = e.target.value;

        if (selectedLimit === "all") {
            navigate(`/${resource}`);
            return;
        }

        navigate(`/${resource}?limit=${selectedLimit}&offset=0&sort=${sort || sortOptions[resource][0].value}`);
    };

    const handleSortChange = (e) => {
        const newSort = e.target.value;

        navigate(`/${resource}?limit=${limit}&offset=0&sort=${newSort}`);
    };

    return (
        <div className="build-pagination-container">
            <div className="build-pagination">
                Showing page {currentPage} of {totalPages}&nbsp;

                <Link
                    to={makePageUrl(1)}
                    title="First page"
                    className={currentPage === 1 ? "disabled" : ""}
                >
                    &lt;&lt;
                </Link>

                <Link
                    to={makePageUrl(previous_page)}
                    title="Previous page"
                    className={!previous_page ? "disabled" : ""}
                >
                    &lt;
                </Link>

                <Link
                    to={makePageUrl(next_page)}
                    title="Next page"
                    className={!next_page ? "disabled" : ""}
                >
                    &gt;
                </Link>

                <Link
                    to={makePageUrl(totalPages)}
                    title="Last page"
                    className={!next_page ? "disabled" : ""}
                >
                    &gt;&gt;
                </Link>

                &nbsp; Items per page &nbsp;

                <select
                    onChange={handleLimitChange}
                    value={limit >= meta.total ? "all" : limit}
                >
                    {[5, 10, 15, 20].map((n) => (
                        <option key={n} value={n}>{n}</option>
                    ))}
                    <option value="all">Show All</option>
                </select>
            </div>

            <div className="build-sorting">
                Sort by:&nbsp;

                <select
                    onChange={handleSortChange}
                    value={sort || sortOptions[resource][0].value}
                >
                    {sortOptions[resource].map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default Pagination;