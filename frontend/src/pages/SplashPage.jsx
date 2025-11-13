import React from "react";
import { Link } from "react-router-dom";

export default function SplashPage() {
    return (
        <div
            className="d-flex flex-column justify-content-center align-items-center text-center text-light"
            style={{
                minHeight: "100vh",
                width: "100vw",
                overflow: "hidden",
                backgroundColor: "#111",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
            }}
        >
            {/* Banner */}
            <div className="mb-4 d-flex justify-content-center w-100">
                <img
                    src="/images/BountyHunterFlyer.jpeg" // keep your static banner here
                    alt="Monster Bounty Banner"
                    className="img-fluid"
                    style={{
                        maxWidth: "600px", // limits banner width
                        borderBottomLeftRadius: "1rem",
                        borderBottomRightRadius: "1rem",
                        boxShadow: "0 4px 20px rgba(255, 0, 0, 0.3)",
                    }}
                />
            </div>

            {/* Content */}
            <div className="container text-center px-4">
                <h1 className="display-4 fw-bold text-warning mb-3">
                    Welcome to Monster Bounty
                </h1>
                <p className="lead mb-5">
                    The world’s most dangerous monsters are on the loose — and only the
                    bravest bounty hunters can stop them. Join the hunt, prove your worth,
                    and rise through the ranks!
                </p>

                {/* Buttons */}
                <div className="d-flex justify-content-center gap-4 flex-wrap">
                    <Link
                        to="/bountyboard"
                        className="btn btn-outline-warning btn-lg px-5 fw-bold"
                    >
                        View Bounty Board
                    </Link>
                    <Link to="/apply" className="btn btn-danger btn-lg px-5 fw-bold">
                        Apply Now
                    </Link>
                </div>
            </div>
        </div>
    );
}
