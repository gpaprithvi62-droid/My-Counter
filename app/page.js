"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Counter from "./components/counter";
import ListView from "./components/ListView";

export default function Home() {
  const [list, setList] = useState([]);
  const [isAscending, setIsAscending] = useState(true);

  // Load saved list from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedList = localStorage.getItem("numberList");
      if (storedList) setList(JSON.parse(storedList));
    }
  }, []);

  // Save list to localStorage on change
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("numberList", JSON.stringify(list));
    }
  }, [list]);

  // Add number if not a duplicate
  const handleAdd = (number) => {
    if (!list.includes(number)) {
      setList([...list, number]);
    } else {
      alert("Number already exists in the list!");
    }
  };

  const toggleSort = () => setIsAscending(!isAscending);

  const reset = () => setList([]);

  const sortedList = [...list].sort((a, b) => (isAscending ? a - b : b - a));
  const highest = list.length > 0 ? Math.max(...list) : null;
  const lowest = list.length > 0 ? Math.min(...list) : null;

  return (
    <div className="font-sans min-h-screen p-8 pb-20 bg-gradient-to-br from-pink-500 via-purple-600 to-purple-800 text-white flex flex-col justify-center items-center">
      <main className="flex flex-col gap-8 max-w-4xl w-full items-center text-center">
        <h1 className="text-4xl font-bold mb-4">MY COUNTER & LISTING APP</h1>

        {/* Your Counter component */}
        <Counter onAdd={handleAdd} />

        {/* Button container with good spacing, full width on md screens */}
<div className="flex justify-center gap-8 mt-8 w-full">
  <button
    onClick={toggleSort}
    className="mt-4 mb-4 ml-4 mr-4 px-4 py-4 bg-blue-500 text-white rounded-full hover:bg-blue-700 active:bg-blue-800 transition shadow-md"
    type="button"
  >
    Sort: {isAscending ? "Ascending" : "Descending"}
  </button>
  <button
    onClick={reset}
    className="mt-4 mb-4 ml-4 mr-4.. px-4 py-4 bg-blue-500 text-white rounded-full hover:bg-blue-700 active:bg-blue-800 transition shadow-md"
    type="button"
  >
    Reset
  </button>
</div>
        {/* ListView component to render the number list */}
        <ListView list={sortedList} highest={highest} lowest={lowest} />
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
