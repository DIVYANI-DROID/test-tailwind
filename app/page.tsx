"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";

const LandingPage: FC = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">

      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-4 border-b">
        <h1 className="text-xl font-semibold tracking-tight">
          ⚖️ LexAI
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => router.push("/login")}
            className="text-sm text-gray-600 hover:text-black"
          >
            Login
          </button>
          <button
            onClick={() => router.push("/signup")}
            className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:opacity-80"
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-6 py-24">
        <h2 className="text-5xl font-semibold max-w-3xl leading-tight">
          AI-powered legal research for modern lawyers
        </h2>

        <p className="mt-6 text-gray-600 max-w-xl">
          Upload case documents, explore legal precedents, and get instant,
          grounded insights powered by intelligent retrieval.
        </p>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => router.push("/signup")}
            className="bg-black text-white px-6 py-3 rounded-xl text-sm shadow-md hover:shadow-lg transition"
          >
            Get Started
          </button>

          <button
            onClick={() => router.push("/login")}
            className="border px-6 py-3 rounded-xl text-sm hover:bg-gray-100"
          >
            Login
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 pb-20 max-w-6xl mx-auto">

        <div className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
          <h3 className="font-medium text-lg">Case Analysis</h3>
          <p className="text-sm text-gray-600 mt-2">
            Understand legal cases with AI-powered summaries and reasoning.
          </p>
        </div>

        <div className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
          <h3 className="font-medium text-lg">Document Upload</h3>
          <p className="text-sm text-gray-600 mt-2">
            Upload PDFs and build your own legal knowledge base.
          </p>
        </div>

        <div className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
          <h3 className="font-medium text-lg">Smart Retrieval</h3>
          <p className="text-sm text-gray-600 mt-2">
            Get precise answers grounded in real legal documents.
          </p>
        </div>

      </div>

    </div>
  );
};

export default LandingPage;