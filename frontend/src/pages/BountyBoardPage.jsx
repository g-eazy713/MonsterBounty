import React, { useEffect, useState } from "react";
import hunterImages from "../components/hunterImages"; // fallback images
import BountyHunterList from "../components/BountyHunterList.jsx";
import Modal from "../components/Modal.jsx"; // simple modal component

export default function BountyHunterBoard() {
    const [hunters, setHunters] = useState([]);
    const [editingHunterId, setEditingHunterId] = useState(null);
    const [editingData, setEditingData] = useState({});
    const [modalHunter, setModalHunter] = useState(null);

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

    // Start editing
    const startEditing = (hunter) => {
        setEditingHunterId(hunter.id);
        setEditingData({
            name: hunter.name,
            age: hunter.age,
            weapon: hunter.weapon,
            experience: hunter.experience,
            imageUrl: hunter.imageUrl,
        });
    };

    // Save edit
    const handleSave = async (id) => {
        try {
            const res = await fetch(`http://localhost:8080/api/bountyhunters/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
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

    // Delete hunter
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this bounty hunter?")) return;
        try {
            const res = await fetch(`http://localhost:8080/api/bountyhunters/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete");
            fetchHunters();
        } catch (err) {
            console.error(err);
            alert("Delete failed");
        }
    };

    // Open modal
    const openModal = (hunter) => setModalHunter(hunter);
    const closeModal = () => setModalHunter(null);

    return (
        <div className="bounty-board container py-4">
            <h2 className="page-title mb-4 text-warning text-center">Bounty Hunter Board</h2>

            <BountyHunterList
                hunters={hunters}
                fetchHunters={fetchHunters}
                editingHunterId={editingHunterId}
                editingData={editingData}
                setEditingData={setEditingData}
                startEditing={startEditing}
                handleSave={handleSave}
                handleDelete={handleDelete}
                openModal={openModal}
            />

            {modalHunter && (
                <Modal onClose={closeModal}>
                    <img
                        src={modalHunter.imageUrl || hunterImages[modalHunter.id]}
                        alt={modalHunter.name}
                        style={{ width: "100%", maxHeight: "80vh", objectFit: "contain" }}
                    />
                    <h3 className="mt-3">{modalHunter.name}</h3>
                    <p>Weapon: {modalHunter.weapon}</p>
                    <p>Age: {modalHunter.age}</p>
                    <p>Experience: {modalHunter.experience}</p>
                </Modal>
            )}
        </div>
    );
}
