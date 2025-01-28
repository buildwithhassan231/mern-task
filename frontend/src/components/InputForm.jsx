import React from "react";

const InputForm = ({ inputData, setInputData, onSubmit }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const lines = inputData.split("\n");
        const data = lines.slice(1).map(line => line.split(" "));
        onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white p-6 rounded-lg shadow-md">
            <textarea
                rows="6"
                value={inputData}
                onChange={(e) => setInputData(e.target.value)}
                placeholder="Enter input data..."
                className="w-full p-3 border rounded-lg"
            />
            <button type="submit" className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
                Sort Data
            </button>
        </form>
    );
};

export default InputForm;
