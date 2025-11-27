"use client";
import React from "react";
import { SignOut } from "../actions";

const Logout = () => {
  return (
    <button
      className="bg-green-500 font-bold px-6 py-2 mt-3"
      onClick={() => SignOut()}
    >
      Logout
    </button>
  );
};

export default Logout;
