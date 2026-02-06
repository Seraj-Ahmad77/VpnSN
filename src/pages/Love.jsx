import React from "react";
import photo from "../assets/gf_vpnn.jpg";
import love_letter from "../assets/love_letter.jpeg";
import friend from "../assets/friend.jpeg"; // dost ka photo
import friend2 from "../assets/friend2.jpeg"; // dost ka photo

const Love = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-pink-50 px-4 py-8">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-6 text-center overflow-auto">

        <h1 className="text-3xl md:text-4xl font-extrabold text-red-600 mb-6">
          I Love You ❤️ <br />
          MERI JAAN
        </h1>

        {/* GF Photo */}
        <img
          src={photo}
          alt="My Love"
          className="w-full h-auto rounded-2xl shadow-xl border-2 border-pink-300 object-contain mb-4"
        />

        {/* Friend Photo */}
        <h2 className="text-xl font-bold text-purple-600 mb-2">
          Lover
        </h2>

        <img
          src={friend}
          alt="My Friend"
          className="w-full h-auto rounded-2xl shadow-xl border-2 border-purple-300 object-contain mb-4"
        />
        <img
          src={friend2}
          alt="My Friend"
          className="w-full h-auto rounded-2xl shadow-xl border-2 border-purple-300 object-contain mb-4"
        />

        <p className="text-lg text-gray-800 leading-relaxed mb-6">
          Happy Valentine’s Day my love 💕 <br />
          You are the reason for my smile every day 😘 <br />
          I promise to love you forever ❤️
        </p>

        {/* Love Letter */}
        <img
          src={love_letter}
          alt="Love Letter"
          className="w-full h-auto rounded-2xl shadow-xl border-2 border-pink-300 object-contain"
        />
      </div>
    </div>
  );
};

export default Love;