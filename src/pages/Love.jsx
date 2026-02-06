import React from "react";
import photo from "../assets/gf_vpnn.jpg";
import love_letter from "../assets/love_letter.jpeg";

const Love = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-pink-50 px-4 py-8">
      {/* Card */}
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-6 text-center overflow-auto">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-red-600 mb-6">
          I Love You ❤️ <br />
          MERI JAAN
        </h1>

        {/* Girl Photo */}
        <div className="mb-6">
          <img
            src={photo}
            alt="My Love"
            className="w-full h-auto rounded-2xl shadow-xl border-2 border-pink-300 object-contain"
          />
        </div>

        {/* Message */}
        <p className="text-lg md:text-xl text-gray-800 leading-relaxed mb-6 px-2">
          Happy Valentine’s Day my love 💕 <br />
          You are the reason for my smile every day 😘 <br />
          I promise to love you forever ❤️
        </p>

        {/* Love Letter */}
        <div>
          <img
            src={love_letter}
            alt="Love Letter"
            className="w-full h-auto rounded-2xl shadow-xl border-2 border-pink-300 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Love;