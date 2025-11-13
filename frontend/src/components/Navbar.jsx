import React from "react";
import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-black shadow w-100 m-0 p-0">
            <div className="container-fluid px-4">
                {/* Navbar Brand with Image */}
                <NavLink className="navbar-brand" to="/">
                    <img
                        src="/images/BountyHunterFlyer.jpeg" // your static banner image
                        alt="Monster Bounty Banner"
                        style={{ height: "100px", objectFit: "contain" }} // adjust size
                        className="d-inline-block align-top"
                    />
                </NavLink>

                {/* Hamburger for mobile */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Links */}
                <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                    <ul className="navbar-nav gap-3">
                        <li className="nav-item">
                            <NavLink
                                className={({ isActive }) => `nav-link fw-semibold ${isActive ? "text-warning" : "text-white"}`} to="/">
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                className={({ isActive }) => `nav-link fw-semibold ${isActive ? "text-warning" : "text-white"}`} to="/bountyboard">
                                Bounty Board
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                className={({ isActive }) => `nav-link fw-semibold ${isActive ? "text-warning" : "text-white"}`} to="/apply">
                                Apply
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
