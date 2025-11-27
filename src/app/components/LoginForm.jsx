"use client";
import React, { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("All field required");
      return;
    }
    try {
      const response = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (response.error) {
        setError("Invalid Credentials");
        return;
      }
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="grid place-items-center h-screen">
      <div className="shadow-lg border-2 rounded-lg border-green-400 p-3">
        <h1 className="text-xl font-bold my-4">Login Form</h1>
        <form className="flex flex-col gap-3 mb-3" onSubmit={handleSubmit}>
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
          <button className="bg-green-600 text-white font-bold cursor-pointer px-6 py-2">
            Login
          </button>
        </form>
        {/* social Login */}
        <div className="mb-4">
          <button
            onClick={() => signIn("google", { redirectTo: "/dashboard" })}
            className="shadow-xl bg-blue-500 text-white px-4 py-2 w-full"
          >
            Sign in with Google
          </button>
        </div>
        {/* social Login */}
        {error && (
          <div className="bg-red-500 text-sm w-fit py-1 px-3 rounded-md mt-2">
            {error}
          </div>
        )}
        <div className="text-right">
          <Link className="text-sm mt-3" href={"/register"}>
            Dont have an Account? <span className="underline">Register</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
