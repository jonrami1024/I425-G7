/**
 * Author: Jonathan Ramirez-Molina
 * Date: 11/24/2026
 * File: home.jsx
 * Description: home page of the MK8 API site
 */

import {Link} from "react-router-dom";

const Home = () => {
    return (
        <>
            <section className="content-box">
                <h2>Welcome to the Mario Kart 8 API</h2>
                <hr/>
                <br/>
                <p>
                    The Mario Kart 8 API is an unofficial, open-source utility that provides access to various data and
                    resources related to the popular racing game, Mario Kart 8.
                </p>
                <p>
                    The MK8 API contains all <Link to="/characters">character</Link>, <Link to="/karts">kart</Link>,{" "}
                    <Link to="/tires">tire</Link>, and <Link to="/gliders">glider</Link> stats, including speed,
                    acceleration, weight, handling, traction, and mini-turbo.
                </p>
            </section>
            <section className="content-box">
                <h2>About the API</h2>
                <hr/>
                <br/>
                <p>
                    The MK8 API is designed to provide developers and enthusiasts with easy access to the game's build
                    stats, allowing them to create their own applications, websites,
                    or tools that utilize this information.
                </p>
                <p>
                    One primary example of this would be the <Link to="/buildcalculator">build calculator</Link>,
                    which allows users to input their desired character, kart, tire, and glider
                    combination and receive the resulting stats for that build. This can be useful for players who want
                    to optimize their builds for specific tracks or playstyles.
                </p>
            </section>
            <section className="content-box">
                <h2>Ready to Get Started?</h2>
                <hr/>
                <br/>
                <p>
                    Browse every character and their stats, or see the builds shared by the community.
                </p>
                <p>
                    <Link to="/characters" className="home-button">Browse Characters</Link>
                    <Link to="/builds" className="home-button">View Community Builds</Link>
                </p>
            </section>
        </>
    );
};

export default Home;
