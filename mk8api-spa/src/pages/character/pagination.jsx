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

    const {
        limit,
        total_pages: totalPages,
        current_page: currentPage,
        next_page,
        previous_page,
        sort
    } = meta;

    const makePageUrl = (page) => {
        const currentPage = page && page > 0 ? page : 1;
        const offset = (currentPage - 1) * limit;

        let url = `/characters?limit=${limit}&offset=${offset}`;

        if (sort) url += `&sort=${sort}`;

        return url;
    };

    const handleLimitChange = (e) => {
    const selectedLimit = e.target.value;

    // Show all characters
    if (selectedLimit === "all") {
        navigate("/characters");
        return;
    }

    navigate(`/characters/?limit=${selectedLimit}&offset=0&sort=${sort || "driver_id"}`);
};

    const handleSortChange = (e) => {
        const sort = e.target.value;
        const search = location.search;

        let newSearch;

        if (search.includes("sort=")) {
            newSearch = search.replace(/sort=[^&]*/, `sort=${sort}`);
        } else {
            newSearch = search ? `${search}&sort=${sort}` : `?sort=${sort}`;
        }

        navigate(`${location.pathname}${newSearch}`);
    };

    return (
        <div className="build-pagination-container">
            <div className="build-pagination">
                Showing page {currentPage} of {totalPages}&nbsp;

                <Link to={makePageUrl(1)}
                      title="First page"
                      className={currentPage === 1 ? "disabled" : ""}>
                    &lt;&lt;
                </Link>

                <Link to={makePageUrl(previous_page)}
                      title="Previous page"
                      className={currentPage === 1 ? "disabled" : ""}>
                    &lt;
                </Link>

                <Link to={makePageUrl(next_page)}
                      title="Next page"
                      className={next_page == null ? "disabled" : ""}>
                    &gt;
                </Link>

                <Link to={makePageUrl(totalPages)}
                      title="Last page"
                      className={next_page == null ? "disabled" : ""}>
                    &gt;&gt;
                </Link>

                &nbsp; Items per page &nbsp;

                <select onChange={handleLimitChange} value={limit}>
                    {[5, 10, 15, 20].map((n) => (
                        <option key={n} value={n}>{n}</option>
                    ))}
                    <option value="all">Show All</option>
                </select>
            </div>

            <div className="build-sorting">
                Sort by:&nbsp;

                <select onChange={handleSortChange} value={sort || "driver_id"}>
                    <option value="driver_id">Character ID Ascending</option>
                    <option value="-driver_id">Character ID Descending</option>
                    <option value="name">Name A-Z</option>
                    <option value="-name">Name Z-A</option>
                </select>
            </div>
        </div>
    );
};

export default Pagination;
