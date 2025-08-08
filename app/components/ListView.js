import React from "react";

export default function ListView({ list, highest, lowest }) {
  return (
    <div className="w-full max-w-md mt-6 bg-purple-900 bg-opacity-40 border border-purple-700 shadow rounded-md px-4 py-3 text-white text-center">
      <h2 className="text-2xl mb-2">List of Numbers</h2>
      <ul className="list-disc list-inside max-h-64 overflow-y-auto w-full">
        {list.length === 0 ? (
          <li className="italic text-purple-300">No numbers added yet.</li>
        ) : (
          list.map((num, index) => {
            const isHighest = num === highest;
            const isLowest = num === lowest;
            return (
              <li
                key={`${num}-${index}`}
                className={`
                  px-2 py-1 mb-1 rounded transition-colors duration-300
                  ${isHighest ? "bg-green-600 font-bold" : ""}
                  ${isLowest ? "bg-red-600 italic" : ""}
                  text-white
                `}
              >
                {num}
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
