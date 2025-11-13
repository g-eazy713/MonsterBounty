import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        weapon: "",
        experienceLevel: "",
        imageUrl: ""
    });

    const [preview, setPreview] = useState(null);

    // Fetch existing hunter data
    useEffect(() => {
        const fetchHunter = async () => {
            try {
                const res = await fetch(`http://localhost:8080/api/bountyhunters/${id}`);
                if (!res.ok) throw new Error("Failed to fetch bounty hunter");
                const data = await res.json();

                setFormData({
                    name: data.name,
                    age: data.age,
                    weapon: data.weapon,
                    experienceLevel: data.experienceLevel,
                    imageUrl: data.imageUrl || ""
                });

                setPreview(data.imageUrl);
            } catch (err) {
                console.error(err);
                alert("Failed to load bounty hunter data.");
            }
        };
        fetchHunter();
    }, [id]);

    // Handle changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === "imageUrl") {
            setPreview(value);
        }
    };

    // Submit PUT request
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`http://localhost:8080/api/bountyhunters/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (!res.ok) throw new Error("Failed to update bounty hunter");

            alert("Bounty Hunter updated successfully!");
            navigate("/");
        } catch (err) {
            console.error(err);
            alert("Failed to update bounty hunter.");
        }
    };

    return (
        <div className="container py-4">
            <h2 className="mb-4 text-warning text-center">Edit Bounty Hunter</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        className="form-control"
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="text"
                        name="weapon"
                        placeholder="Weapon"
                        className="form-control"
                        value={formData.weapon}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <textarea
                        name="experienceLevel"
                        placeholder="Experience"
                        className="form-control"
                        value={formData.experienceLevel}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* IMAGE URL INPUT */}
                <div className="mb-3">
                    <input
                        type="text"
                        name="imageUrl"
                        placeholder="Image URL"
                        className="form-control"
                        value={formData.imageUrl}
                        onChange={handleChange}
                    />
                </div>

                {/* Preview */}
                {preview && (
                    <div className="mb-3 text-center">
                        <img
                            src={preview}
                            alt="Preview"
                            style={{ width: "200px", borderRadius: "10px" }}
                        />
                        <p className="text-muted mt-2">Image Preview</p>
                    </div>
                )}

                <button className="btn btn-warning w-100">Update</button>
            </form>
        </div>
    );
}
