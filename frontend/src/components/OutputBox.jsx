import React from "react";

const OutputBox = ({ output }) => {
    return (
        <div className="mt-6 p-4 w-full max-w-lg bg-white rounded-lg shadow-md text-gray-800 text-lg">
            <strong>Sorted Output:</strong>
            <p className="mt-2 bg-gray-100 p-3 rounded-md">{output.join(" ")}</p>
        </div>
    );
};

export default OutputBox;
