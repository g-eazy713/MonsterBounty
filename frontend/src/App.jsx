import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SplashPage from "./pages/SplashPage";
import ApplyPage from "./pages/ApplyPage";
import ResultsPage from "./pages/ResultsPage";
import ErrorPage from "./pages/ErrorPage";
import BountyBoardPage from "./pages/BountyBoardPage";
import EditPage from "./pages/EditPage.jsx";
import './App.css';


function App() {
    const [hunters, setHunters] = useState([]);
    const [error, setError] = useState(null);

    const fetchHunters = async () => {
        try {
            const res = await fetch("http://localhost:8080/api/bountyhunters"); // updated endpoint
            if (!res.ok) throw new Error("Failed to fetch bounty hunters");
            const data = await res.json();
            setHunters(data);
            setError(null);
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchHunters();
    }, []);

    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<SplashPage />} />
                <Route path="/bountyboard" element={<BountyBoardPage hunters={hunters} error={error} />}/>
                <Route path="/apply" element={<ApplyPage fetchHunters={fetchHunters} />}/>
                <Route path="/results" element={<ResultsPage />} />
                <Route path="/error" element={<ErrorPage />} />
                <Route path="/edit/:id" element={<EditPage />} />

            </Routes>
        </Router>
    );
}

export default App;
