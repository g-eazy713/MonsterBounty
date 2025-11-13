import React from "react";

export default function ResultsPage({ hunters, searchTerm }) {
    if (!hunters || hunters.length === 0) {
        return (
            <div className="text-center text-light mt-5">
                <h2>No bounty hunters found.</h2>
            </div>
        );
    }

    // Optional: filter by searchTerm if provided
    const filteredHunters = searchTerm
        ? hunters.filter((hunter) =>
            hunter.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : hunters;

    if (filteredHunters.length === 0) {
        return (
            <div className="text-center text-light mt-5">
                <h2>No bounty hunters match your search.</h2>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <h1 className="text-warning text-center mb-4">Search Results</h1>
            <div className="row">
                {filteredHunters.map((hunter) => (
                    <div key={hunter.id} className="col-md-4 mb-4">
                        <div className="card bg-dark text-light h-100 shadow">
                            <img
                                src={hunter.imageUrl}
                                alt={hunter.name}
                                className="card-img-top"
                                style={{ objectFit: "cover", height: "250px" }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{hunter.name}</h5>
                                <p className="card-text">
                                    <strong>Age:</strong> {hunter.age} <br />
                                    <strong>Weapon:</strong> {hunter.weapon} <br />
                                    <strong>Experience:</strong> {hunter.experience}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
