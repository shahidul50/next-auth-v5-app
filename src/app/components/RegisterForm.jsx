"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setError("All field required");
      return;
    }

    if (!(password === confirmPassword)) {
      setError(`password don't match`);
      return;
    }
    try {
      const resUserExist = await fetch("api/userExists", {
        method: "POST",
        headers: {
          "content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });
      const { user } = await resUserExist.json();
      if (user) {
        setError("User Already Exist!!");
        return;
      }

      const res = await fetch("api/register", {
        method: "POST",
        headers: {
          "content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const { message, success } = await res.json();

      console.log("register-responce: ", message);
      console.log("register-responce1: ", success);

      if (res.ok) {
        const form = e.target;
        form.reset();
        setError("");
        router.push("/");
      } else {
        console.log("User registration failed");
      }
    } catch (error) {
      console.log("Error during registration: ", error);
    }
  };
  return (
    <div className="grid place-items-center h-screen">
      <div className="shadow-lg border-2 rounded-lg border-green-400 p-3">
        <h1 className="text-xl font-bold my-4">Register Form</h1>
        <form className="flex flex-col gap-3 mb-3" onSubmit={handleSubmit}>
          <input
            className="w-[400px] border border-gray-200 py-2 px-6 bg-zinc-100/10"
            type="text"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="w-[400px] border border-gray-200 py-2 px-6 bg-zinc-100/10"
            type="email"
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-[400px] border border-gray-200 py-2 px-6 bg-zinc-100/10"
            type="password"
            placeholder="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            className="w-[400px] border border-gray-200 py-2 px-6 bg-zinc-100/10"
            type="password"
            placeholder="confirm password"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button className="bg-green-600 text-white font-bold cursor-pointer px-6 py-2">
            Register
          </button>
          {error && (
            <div className="bg-red-500 text-sm w-fit py-1 px-3 rounded-md mt-2">
              {error}
            </div>
          )}
          <Link className="text-sm mt-3 text-right" href={"/"}>
            {" "}
            Already have an Account? <span className="underline">Login</span>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
