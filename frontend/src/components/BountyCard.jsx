import { useState } from "react";

export default function BountyCard({ hunter, editingId, editingData, setEditingData, startEditing, handleSave, handleDelete }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="hunter-card bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-700 p-2">
            {editingId === hunter.id ? (
                <div className="hunter-edit-form flex flex-col gap-2">
                    <input
                        type="text"
                        value={editingData.name}
                        onChange={e => setEditingData({...editingData, name: e.target.value})}
                        placeholder="Name"
                    />
                    <input
                        type="number"
                        value={editingData.age}
                        onChange={e => setEditingData({...editingData, age: e.target.value})}
                        placeholder="Age"
                    />
                    <input
                        type="text"
                        value={editingData.weapon}
                        onChange={e => setEditingData({...editingData, weapon: e.target.value})}
                        placeholder="Weapon"
                    />
                    <textarea
                        value={editingData.experience}
                        onChange={e => setEditingData({...editingData, experience: e.target.value})}
                        placeholder="Experience"
                    />
                    <input
                        type="text"
                        placeholder="Image URL"
                        value={editingData.imageUrl || ""}
                        onChange={e => setEditingData({...editingData, imageUrl: e.target.value})}
                    />
                    <div className="flex gap-2">
                        <button className="btn btn-success flex-1" onClick={() => handleSave(hunter.id)}>Save</button>
                        <button className="btn btn-secondary flex-1" onClick={() => startEditing(null)}>Cancel</button>
                    </div>
                </div>
            ) : (
                <>
                    {/* Image with modal */}
                    <img
                        src={hunter.imageUrl}
                        alt={hunter.name}
                        className="w-full h-64 object-contain cursor-pointer"
                        onClick={() => setIsOpen(true)}
                    />
                    {isOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
                            <div className="relative bg-yellow-100 border-4 border-brown-700 rounded-lg shadow-xl max-w-md w-full p-4 text-center font-serif">

                                {/* Big Image */}
                                <img
                                    src={hunter.imageUrl}
                                    alt={hunter.name}
                                    className="w-full h-auto rounded-lg border-2 border-brown-700 mb-4"
                                />

                                {/* Wanted Poster Text */}
                                <h2 className="text-3xl font-bold text-brown-800 mb-2">WANTED</h2>
                                <h3 className="text-2xl font-bold text-red-700 mb-2">{hunter.name}</h3>
                                <p className="text-lg font-semibold text-black mb-1">Weapon: {hunter.weapon}</p>
                                <p className="text-lg font-semibold text-black mb-1">Age: {hunter.age}</p>
                                <p className="text-lg font-semibold text-black mb-3">{hunter.experience}</p>

                                <button
                                    className="absolute top-2 right-2 bg-red-700 text-white px-3 py-1 rounded-lg font-bold hover:bg-red-800"
                                    onClick={() => setIsOpen(false)}
                                >
                                    X
                                </button>
                            </div>
                        </div>
                    )}


                    <div className="hunter-info mt-2 text-center">
                        <h5 className="text-xl font-bold text-white">{hunter.name}</h5>
                        <p className="text-gray-300">Weapon: {hunter.weapon}</p>
                        <p className="text-gray-300">Age: {hunter.age}</p>
                        <p className="text-gray-300">Experience: {hunter.experience}</p>
                    </div>

                    <div className="hunter-actions flex justify-between mt-2">
                        <button className="btn btn-warning flex-1 me-1" onClick={() => startEditing(hunter)}>Edit</button>
                        <button className="btn btn-danger flex-1 ms-1" onClick={() => handleDelete(hunter.id)}>Delete</button>
                    </div>
                </>
            )}
        </div>
    );
}
