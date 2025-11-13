import React, { useState } from "react";
import hunterImages from "../components/hunterImages";

export default function BountyHunterList({
                                             hunters = [],
                                             fetchHunters,
                                             editingHunterId,
                                             editingData,
                                             setEditingData,
                                             startEditing,
                                             handleSave,
                                             handleDelete,
                                             openModal,
                                         }) {
    return (
        <div className="hunter-grid">
            {hunters.map((hunter) => (
                <div key={hunter.id} className="hunter-card">
                    <img
                        src={hunter.imageUrl || hunterImages[hunter.id]}
                        alt={hunter.name}
                        className="hunter-image cursor-pointer"
                        onClick={() => openModal(hunter)}
                    />

                    {editingHunterId === hunter.id ? (
                        <div className="hunter-edit-form">
                            <input
                                type="text"
                                value={editingData.name}
                                onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                                placeholder="Name"
                            />
                            <input
                                type="number"
                                value={editingData.age}
                                onChange={(e) => setEditingData({ ...editingData, age: e.target.value })}
                                placeholder="Age"
                            />
                            <input
                                type="text"
                                value={editingData.weapon}
                                onChange={(e) => setEditingData({ ...editingData, weapon: e.target.value })}
                                placeholder="Weapon"
                            />
                            <textarea
                                value={editingData.experience}
                                onChange={(e) => setEditingData({ ...editingData, experience: e.target.value })}
                                placeholder="Experience"
                            />
                            <input
                                type="text"
                                value={editingData.imageUrl || ""}
                                onChange={(e) => setEditingData({ ...editingData, imageUrl: e.target.value })}
                                placeholder="Image URL"
                            />
                            <div className="edit-buttons">
                                <button className="btn btn-success" onClick={() => handleSave(hunter.id)}>Save</button>
                                <button className="btn btn-secondary" onClick={() => startEditing({ id: null })}>Cancel</button>
                            </div>
                        </div>
                    ) : (
                        <div className="hunter-info">
                            <h5>{hunter.name}</h5>
                            <p>Weapon: {hunter.weapon}</p>
                            <p>Age: {hunter.age}</p>
                            <p>Experience: {hunter.experience}</p>
                            <div className="hunter-actions">
                                <button className="btn btn-warning me-2" onClick={() => startEditing(hunter)}>Edit</button>
                                <button className="btn btn-danger" onClick={() => handleDelete(hunter.id)}>Delete</button>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
