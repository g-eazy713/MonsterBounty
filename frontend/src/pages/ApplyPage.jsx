import React, { useState } from "react";

export default function ApplyPage({ fetchHunters }) {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        weapon: "",
        experience: "",
        imageUrl: "",   // ⭐ NEW FIELD
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:8080/api/bountyhunters", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to submit");

            fetchHunters();
            alert("Bounty hunter submitted!");
        } catch (err) {
            console.error("Submit error:", err);
            alert("Failed to submit bounty hunter");
        }
    };

    return (
        <div className="apply-page-container">
            <h2 className="apply-page-title">Apply as a Bounty Hunter</h2>

            <form className="apply-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="weapon"
                    placeholder="Weapon"
                    value={formData.weapon}
                    onChange={handleChange}
                    required
                />
                <textarea
                    name="experience"
                    placeholder="Experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                />

                {/* ⭐ NEW FIELD FOR IMAGE URL */}
                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL (https://...)"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    required
                />

                <button type="submit" className="apply-submit-btn">
                    Submit
                </button>
            </form>
        </div>
    );
}
