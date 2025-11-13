import React from "react";
import { Link } from "react-router-dom";

export default function ErrorPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-center text-red-500">
            <h1 className="text-4xl font-bold mb-4">Oops!</h1>
            <p className="mb-8">Something went wrong. Please try again later.</p>
            <Link
                to="/"
                className="bg-yellow-500 hover:bg-yellow-600 py-3 px-6 rounded font-bold text-gray-900"
            >
                Back to Home
            </Link>
        </div>
    );
}
