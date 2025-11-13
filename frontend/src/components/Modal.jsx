import React from "react";

export default function Modal({ children, onClose }) {
    return (
        <div
            className="modal-backdrop"
            onClick={onClose}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.8)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 9999,
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{ backgroundColor: "#1a1a1a", padding: "20px", borderRadius: "10px", color: "#fff", maxWidth: "600px", width: "90%" }}
            >
                {children}
            </div>
        </div>
    );
}
