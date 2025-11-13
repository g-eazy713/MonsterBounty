import React, { useState } from "react";

export default function BountyHunterForm({ onSubmit, error }) {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        weapon: "",
        experience: "",
        imageFile: null,
    });
    const [preview, setPreview] = useState(null);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "image") {
            const file = files[0];
            setFormData((prev) => ({ ...prev, imageFile: file }));
            setPreview(file ? URL.createObjectURL(file) : null);
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.age || !formData.weapon || !formData.experience) {
            alert("Please fill in all required fields");
            return;
        }

        // Use FormData to handle file upload
        const submitData = new FormData();
        submitData.append("hunter[name]", formData.name);
        submitData.append("hunter[age]", formData.age);
        submitData.append("hunter[weapon]", formData.weapon);
        submitData.append("hunter[experience]", formData.experience);
        if (formData.imageFile) submitData.append("image", formData.imageFile);

        onSubmit(submitData);

        // Reset form
        setFormData({ name: "", age: "", weapon: "", experience: "", imageFile: null });
        setPreview(null);
    };

    return (
        <div className="form-container">
            <h2 className="form-title">Apply to Become a Bounty Hunter</h2>
            {error && <p className="form-error">{error}</p>}
            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <input
                    type="text"
                    name="name"
                    placeholder="Hunter Name"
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
                <input
                    type="text"
                    name="experience"
                    placeholder="Experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                />
                <input type="file" name="image" accept="image/*" onChange={handleChange} />
                {preview && (
                    <div className="image-preview mt-2">
                        <img src={preview} alt="Preview" style={{ maxHeight: "150px", objectFit: "contain" }} />
                    </div>
                )}
                <button type="submit" className="btn btn-warning mt-3">
                    Submit Application
                </button>
            </form>
        </div>
    );
}
