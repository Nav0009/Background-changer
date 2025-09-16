import { useState } from "react";

function App() {
  const [bgColor, setBgColor] = useState("bg-white");

  const colors = [
    { name: "Red", class: "bg-red-500" },
    { name: "Green", class: "bg-green-500" },
    { name: "Blue", class: "bg-blue-500" },
    { name: "Yellow", class: "bg-yellow-400" },
    { name: "Purple", class: "bg-purple-500" },
    { name: "Gray", class: "bg-gray-500" },
  ];

  return (
    <div className={`h-screen w-full flex flex-col items-center justify-center transition-colors duration-500 ${bgColor}`}>
      <h1 className="text-3xl font-bold text-white mb-6 drop-shadow-lg">
        Background Changer 🎨
      </h1>

      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => setBgColor(color.class)}
            className={`px-4 py-2 rounded-lg text-white font-semibold shadow-md transition hover:scale-105 ${color.class}`}
          >
            {color.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
