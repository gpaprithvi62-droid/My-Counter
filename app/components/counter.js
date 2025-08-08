import React, { useState } from "react";

export default function Counter({ onAdd }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);

  const addToList = () => {
    if (count > 0 && typeof onAdd === "function") {
      onAdd(count);
      setCount(0);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h2 className="text-gray-100 text-2xl font-semibold mb-4">Counter</h2>

      <div className="flex items-center justify-center gap-4 mb-3">
        <button
          type="button"
          onClick={decrement}
          className="px-5 py-2 bg-gradient-to-r from-pink-500 via-purple-600 to-purple-700 text-white font-bold rounded-full shadow-md hover:from-pink-600 hover:via-purple-700 hover:to-purple-800 active:scale-95 transition-transform"
          aria-label="Decrement"
        >
          –
        </button>
        <span className="text-xl font-bold text-white w-12 text-center">{count}</span>
        <button
          type="button"
          onClick={increment}
          className="px-5 py-2 bg-gradient-to-r from-pink-500 via-purple-600 to-purple-700 text-white font-bold rounded-full shadow-md hover:from-pink-600 hover:via-purple-700 hover:to-purple-800 active:scale-95 transition-transform"
          aria-label="Increment"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={addToList}
        disabled={count === 0}
        className={`mt-4 px-8 py-2 rounded-full text-white font-semibold shadow-md transition-transform ${
          count === 0
            ? "bg-green-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 active:scale-75"
        }`}
      >
        Add
      </button>
    </div>
  );
}
