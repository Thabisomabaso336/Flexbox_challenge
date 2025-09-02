import React from "react";
import { Component } from "react";

export default function Flexboxchallenge() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="grid grid-cols-6 gap-4 bg-white p-5 rounded-2xl shadow-lg">
        
        <div className="bg-yellow-400 rounded-md shadow col-start-1 row-start-1 row-span-2 w-20 h-[220px]"></div>
      
        <div className="bg-red-400 rounded-full shadow col-start-2 row-start-1 w-16 h-16"></div>
        <div className="bg-red-400 rounded-md shadow col-start-3 row-start-1 w-20 h-16"></div>
        <div className="bg-blue-400 rounded-md shadow col-start-4 col-span-3 row-start-1 w-[220px] h-20"></div>
        
        <div className="bg-cyan-400 rounded-md shadow col-start-2 col-span-2 row-start-2 w-[140px] h-20"></div>
        <div className="bg-red-400 rounded-full shadow col-start-4 row-start-2 w-16 h-16"></div>
        <div className="bg-yellow-400 rounded-md shadow col-start-5 row-start-2 w-20 h-20"></div>
        <div className="bg-cyan-400 rounded-full shadow col-start-6 row-start-2 w-16 h-16"></div>
  
        <div className="bg-purple-600 rounded-md shadow col-start-1 col-span-2 row-start-3 w-[180px] h-20"></div>
        <div className="bg-cyan-400 rounded-full shadow col-start-3 row-start-3 w-16 h-16"></div>
        <div className="bg-yellow-400 rounded-md shadow col-start-4 col-span-2 row-start-3 w-[140px] h-20"></div>

        <div className="bg-blue-400 rounded-full shadow col-start-1 row-start-4 w-16 h-16"></div>
        <div className="bg-red-400 rounded-md shadow col-start-2 col-span-4 row-start-4 w-[300px] h-20"></div>
        <div className="bg-blue-400 rounded-full shadow col-start-6 row-start-4 w-16 h-16"></div>
      </div>
    </main>
  );
}