import React from "react";

function Neswsletter() {
  return (
    <form className="flex flex-col items-center gap-6 my-8 mb-12 text-center">
      <div>
        <h2 className="font-bold text-2xl">Subscribe now & get 20% off</h2>
        <p className=" text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis,
          tempore?
        </p>
      </div>
      <div className="w-full flex border border-black/20">
        <input
          className="flex-1 outline-none p-[10px]"
          type="email"
          inputMode="email"
          required
          placeholder="enter you email id"
        />
        <button className="bg-black text-white w-40 font-bold" type="submit">
          SUBSCRIBE
        </button>
      </div>
    </form>
  );
}

export default Neswsletter;
