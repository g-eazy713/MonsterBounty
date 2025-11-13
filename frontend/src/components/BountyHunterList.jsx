import React, { useState } from "react";
import hunterImages from "../components/hunterImages";

export default function BountyHunterList({ hunters = [], fetchHunters }) {
    const [editingId, setEditingId] = useState(null);
    const [editFormData, setEditFormData] = useState({});

    const handleEditClick = (hunter) => {
        setEditingId(hunter.id);
        setEditFormData({
            name: hunter.name,
            age: hunter.age,
            weapon: hunter.weapon,
            experience: hunter.experience
        });
    };

    const handleChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
    };

    const handleSave = async (hunterId) => {
        const form = new FormData();
        form.append("hunter", new Blob([JSON.stringify(editFormData)], { type: "application/json" }));

        try {
            const res = await fetch(`http://localhost:8080/api/bountyhunters/${hunterId}`, {
                method: "PUT",
                body: form
            });
            if (!res.ok) throw new Error("Failed to update hunter");
            setEditingId(null);
            fetchHunters();
        } catch (err) {
            console.error(err);
            alert("Failed to update hunter");
        }
    };

    const handleDelete = async (hunterId) => {
        if (!window.confirm("Are you sure you want to delete this hunter?")) return;
        try {
            await fetch(`http://localhost:8080/api/bountyhunters/${hunterId}`, { method: "DELETE" });
            fetchHunters();
        } catch (err) {
            console.error(err);
            alert("Failed to delete hunter");
        }
    };

    return (
        <div className="flex flex-wrap gap-3">
            {hunters.map((hunter) => (
                <div key={hunter.id} className="hunter-card">
                    <img
                        src={hunter.imageUrl || fallbackImage[hunter.id]}
                        alt={hunter.name}
                        className="hunter-image"
                    />
                    <div className="hunter-card-body">
                        {editingId === hunter.id ? (
                            <>
                                <input
                                    type="text"
                                    name="name"
                                    value={editFormData.name}
                                    onChange={handleChange}
                                    className="form-control mb-2"
                                />
                                <input
                                    type="number"
                                    name="age"
                                    value={editFormData.age}
                                    onChange={handleChange}
                                    className="form-control mb-2"
                                />
                                <input
                                    type="text"
                                    name="weapon"
                                    value={editFormData.weapon}
                                    onChange={handleChange}
                                    className="form-control mb-2"
                                />
                                <textarea
                                    name="experience"
                                    value={editFormData.experience}
                                    onChange={handleChange}
                                    className="form-control mb-2"
                                />
                                <button className="btn btn-success me-2" onClick={() => handleSave(hunter.id)}>
                                    Save
                                </button>
                                <button className="btn btn-secondary" onClick={() => setEditingId(null)}>
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <>
                                <h5>{hunter.name}</h5>
                                <p>Weapon: {hunter.weapon}</p>
                                <p>Age: {hunter.age}</p>
                                <p>Experience: {hunter.experience}</p>
                                <div className="hunter-card-buttons mt-2">
                                    <button className="btn btn-warning me-2" onClick={() => handleEditClick(hunter)}>
                                        Edit
                                    </button>
                                    <button className="btn btn-danger" onClick={() => handleDelete(hunter.id)}>
                                        Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
