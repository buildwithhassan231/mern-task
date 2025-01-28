import React, { useState } from "react";
import axios from "axios";
import InputForm from "../components/InputForm";
import OutputBox from "../components/OutputBox";

const SortPage = () => {
    const [inputData, setInputData] = useState("");
    const [output, setOutput] = useState(null);

    const handleSubmit = async (data) => {
        try {
            const response = await axios.post("http://localhost:5000/api/sort", { inputData: data });
            setOutput(response.data.result);
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center bg-gray-100 p-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Sort Your Data</h2>
            <InputForm inputData={inputData} setInputData={setInputData} onSubmit={handleSubmit} />
            {output && <OutputBox output={output} />}
        </div>
    );
};

export default SortPage;
