/*
 * Author: Jonathan Ramirez-Molina
 * Date: 12/19/2026
 * File: pagination.jsx
 * Description:
 */

import {useLocation, useNavigate} from "react-router-dom";

const Pagination = ({meta}) => {
    const navigate = useNavigate();
    const location = useLocation();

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

        return `${location.pathname}?limit=${limit}&offset=${offset}&sort=${sort || ""}`;
    };

    const handleLimitChange = (e) => {
        const newLimit = e.target.value;

        if (newLimit === "all") {
            navigate(location.pathname);
        } else {
            navigate(`${location.pathname}?limit=${newLimit}&offset=0&sort=${sort || ""}`);
        }
    };

    const handleSortChange = (e) => {
        const newSort = e.target.value;
        navigate(`${location.pathname}?limit=${limit}&offset=0&sort=${newSort}`);
    };

    return (
        <div className="build-pagination-container">
            <div className="build-pagination">
                Showing page {currentPage} of {totalPages}

                <button onClick={() => navigate(makePageUrl(1))} disabled={currentPage === 1}>
                    &lt;&lt;
                </button>

                <button onClick={() => navigate(makePageUrl(previous_page))} disabled={!previous_page}>
                    &lt;
                </button>

                <button onClick={() => navigate(makePageUrl(next_page))} disabled={!next_page}>
                    &gt;
                </button>

                <button onClick={() => navigate(makePageUrl(totalPages))} disabled={currentPage === totalPages}>
                    &gt;&gt;
                </button>

                Items per page

                <select onChange={handleLimitChange} value={limit}>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                    <option value="all">Show All</option>
                </select>
            </div>

            <div className="build-sorting">
                <select onChange={handleSortChange} value={sort || ""}>
                    <option value="body_id">ID Ascending</option>
                    <option value="-body_id">ID Descending</option>
                    <option value="name">Name A-Z</option>
                    <option value="-name">Name Z-A</option>
                </select>
            </div>
        </div>
    );
};

export default Pagination;
