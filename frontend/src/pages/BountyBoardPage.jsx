import React, { useEffect, useState } from "react";
import hunterImages from "../components/hunterImages"; // fallback images

export default function BountyHunterBoard() {
    const [hunters, setHunters] = useState([]);
    const [editingHunterId, setEditingHunterId] = useState(null);
    const [editingData, setEditingData] = useState({});

    // Fetch hunters from backend
    const fetchHunters = async () => {
        try {
            const res = await fetch("http://localhost:8080/api/bountyhunters");
            if (!res.ok) throw new Error("Failed to fetch bounty hunters");
            const data = await res.json();
            setHunters(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchHunters();
    }, []);

    // Start editing a hunter
    const startEditing = (hunter) => {
        setEditingHunterId(hunter.id);
        setEditingData({
            name: hunter.name,
            age: hunter.age,
            weapon: hunter.weapon,
            experience: hunter.experience,
            imageUrl: hunter.imageUrl, // URL now editable
        });
    };

    // Save updated hunter (JSON PUT)
    const handleSave = async (id) => {
        try {
            const res = await fetch(`http://localhost:8080/api/bountyhunters/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(editingData),
            });

            if (!res.ok) throw new Error("Failed to update");

            fetchHunters();
            setEditingHunterId(null);

        } catch (err) {
            console.error(err);
            alert("Update failed");
        }
    };

    // Delete a hunter with confirmation
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this bounty hunter?")) return;

        try {
            const res = await fetch(`http://localhost:8080/api/bountyhunters/${id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Failed to delete");

            fetchHunters();
        } catch (err) {
            console.error(err);
            alert("Delete failed");
        }
    };

    return (
        <div className="bounty-board container py-4">
            <h2 className="page-title mb-4 text-warning text-center">
                Bounty Hunter Board
            </h2>

            <div className="hunter-grid">
                {hunters.map((hunter) => (
                    <div key={hunter.id} className="hunter-card">

                        {editingHunterId === hunter.id ? (
                            <div className="hunter-edit-form">

                                {/* IMAGE PREVIEW */}
                                {editingData.imageUrl && (
                                    <img
                                        src={editingData.imageUrl}
                                        alt="Preview"
                                        className="image-preview"
                                    />
                                )}

                                {/* EDIT FIELDS */}
                                <input
                                    type="text"
                                    value={editingData.name}
                                    onChange={(e) =>
                                        setEditingData({
                                            ...editingData,
                                            name: e.target.value,
                                        })
                                    }
                                    placeholder="Name"
                                />

                                <input
                                    type="number"
                                    value={editingData.age}
                                    onChange={(e) =>
                                        setEditingData({
                                            ...editingData,
                                            age: e.target.value,
                                        })
                                    }
                                    placeholder="Age"
                                />

                                <input
                                    type="text"
                                    value={editingData.weapon}
                                    onChange={(e) =>
                                        setEditingData({
                                            ...editingData,
                                            weapon: e.target.value,
                                        })
                                    }
                                    placeholder="Weapon"
                                />

                                <textarea
                                    value={editingData.experience}
                                    onChange={(e) =>
                                        setEditingData({
                                            ...editingData,
                                            experience: e.target.value,
                                        })
                                    }
                                    placeholder="Experience"
                                />

                                {/* NEW IMAGE URL FIELD */}
                                <input
                                    type="text"
                                    placeholder="Image URL"
                                    value={editingData.imageUrl || ""}
                                    onChange={(e) =>
                                        setEditingData({
                                            ...editingData,
                                            imageUrl: e.target.value,
                                        })
                                    }
                                />

                                <div className="edit-buttons">
                                    <button
                                        className="btn btn-success"
                                        onClick={() => handleSave(hunter.id)}
                                    >
                                        Save
                                    </button>

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => setEditingHunterId(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* DISPLAY IMAGE */}
                                <img
                                    src={hunter.imageUrl || hunterImages[hunter.id]}
                                    alt={hunter.name}
                                    className="hunter-image"
                                />

                                <div className="hunter-info">
                                    <h5>{hunter.name}</h5>
                                    <p>Weapon: {hunter.weapon}</p>
                                    <p>Age: {hunter.age}</p>
                                    <p>{hunter.experience}</p>
                                </div>

                                <div className="hunter-actions">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => startEditing(hunter)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(hunter.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </>
                        )}

                    </div>
                ))}
            </div>
        </div>
    );
}
