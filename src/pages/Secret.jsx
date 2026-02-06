import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Secret = () => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const checkCode = () => {
    if (code === "vpnsn_forever") {
      navigate("/love");
    } else {
      setError("❌ Wrong Secret Code!");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-pink-100 px-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold text-red-500 mb-4">
          Enter Secret Code 🔐
        </h1>

        <p className="mb-4 text-gray-600">
          Agar aap VpnSN me enter karna chahte hain to secret code likhiye
        </p>

        <input
          type="text"
          placeholder="Enter secret code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full border p-2 rounded-lg mb-3"
        />

        <button
          onClick={checkCode}
          className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-700"
        >
          Submit ❤️
        </button>

        {error && <p className="text-red-500 mt-3">{error}</p>}
      </div>
    </div>
  );
};

export default Secret;