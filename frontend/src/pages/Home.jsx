import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <h1 className="text-4xl font-bold mb-6">Sorting App</h1>
            <p className="mb-4 text-lg">Sort strings based on their associated numbers</p>
            <Link to="/sort">
                <button className="bg-white text-blue-500 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-gray-200 transition">
                    Go to Sorting Page
                </button>
            </Link>
        </div>
    );
};

export default Home;
