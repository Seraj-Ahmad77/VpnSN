import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [position, setPosition] = useState({ top: "70%", left: "55%" });
  const navigate = useNavigate();

  const moveButton = () => {
    const randomTop = Math.floor(Math.random() * 60) + "%";
    const randomLeft = Math.floor(Math.random() * 60) + "%";
    setPosition({ top: randomTop, left: randomLeft });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-300 px-4">
      {/* Card */}
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center overflow-hidden">
        <h1 className="text-2xl md:text-3xl font-bold text-pink-600 mb-6">
          Will you be my Valentine? 💖
        </h1>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => navigate("/secret")}
            className="px-5 py-2 bg-lime-500 hover:bg-black transition-all duration-200 text-white rounded-lg shadow-md"
          >
            Yes ❤️
          </button>
        </div>

        {/* Runaway No Button */}
        <button
          onMouseEnter={moveButton}
          onTouchStart={moveButton}
          onClick={moveButton}
          style={{ position: "absolute", ...position }}
          className="px-5 py-2 bg-red-500 hover:bg-gray-500 transition-all duration-200 text-white rounded-lg shadow-md"
        >
          No 😜
        </button>
      </div>
    </div>
  );
};

export default Home;
