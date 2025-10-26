import React, { useState } from "react";

const tabs = [
  { id: "about", label: "About Me" },
  { id: "exp", label: "Experiences" },
  { id: "rec", label: "Recommended" },
];

export default function TabsWidget() {
  const [active, setActive] = useState("rec");
  const activeIndex = tabs.findIndex((t) => t.id === active);

  return (
    <div
      className="bg-gray-800 rounded-xl p-6 shadow-md border border-transparent relative w-[600px] h-[300px] -mx-5 mt-6"
      aria-label="Profile widget"
    >
      <div className="relative w-5 h-5 flex items-center justify-center -mt-3">
        <div className="absolute inset-0 rounded-full border-2 border-gray-400"></div>

        <div className="absolute inset-1 rounded-full border-2 border-gray-400"></div>

        <div className="relative w-4 h-4 bg-gray-800 text-gray-300 flex items-center justify-center rounded-full shadow-inner">
          ?
        </div>
      </div>
      <div className="relative flex items-center justify-between bg-black rounded-2xl overflow-hidden px-2 py-1 mx-7 h-13 -mt-4 mb-2">
        <div
          className="absolute top-1 left-1 h-[calc(100%-8px)] bg-gray-700 transition-all duration-300 ease-in-out rounded-full"
          style={{
            width: `calc(${100 / tabs.length}% - 8px)`,
            transform: `translateX(calc(${activeIndex * 100}% + ${
              activeIndex * 2.6
            }px))`,
          }}
        ></div>

        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`flex-1 relative z-10 py-2 text-sm font-medium text-center transition-all duration-300 rounded-full
              ${
                active === t.id
                  ? "text-white"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        className="relative rounded-md  text-gray-400 leading-relaxed h-[190px] overflow-y-auto -mx-3"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#4b5563 transparent",
        }}
      >
        <div className="pl-10 pr-2">
          {active === "about" && (
            <div>
              <p className="text-lg font-semibold mb-2 text-gray-500">
                Hello! I'm Shiv, your sales rep
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                possimus rem quisquam hic ex! Dolor quos culpa veniam molestiae
                facilis?
                <br />
                <br />
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque
                saepe esse illo corporis doloremque, dolore sint! Recusandae,
                aut? Cupiditate nobis reiciendis nulla molestias numquam labore
                distinctio accusamus at quibusdam voluptatum magni consectetur
                ipsum pariatur perspiciatis et veritatis soluta eos incidunt
                aspernatur, beatae porro enim amet natus expedita? Fuga, iure
                deserunt!
              </p>
            </div>
          )}

          {active === "exp" && (
            <div>
              <p className="text-lg font-semibold mb-2 text-gray-500">
                Experiences
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Salesforce – Account Executive</li>
                <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
                <li>Lorem ipsum dolor sit amet.</li>
                <li>Lorem ipsum dolor sit amet consectetur.</li>
                <li>Lorem ipsum dolor sit amet consectetur adipisicing.</li>
              </ul>
            </div>
          )}

          {active === "rec" && (
            <div>
              <p className="text-lg font-semibold mb-2 text-gray-500">
                Recommended
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Reprehenderit mollitia, porro quis molestias, sapiente
                asperiores ratione ea architecto adipisci dolorum enim accusamus
                illum odit ut.
                <br />
                <br />
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                culpa earum esse sapiente error fugiat velit nisi praesentium
                quidem vitae, atque, nesciunt aperiam deserunt saepe?
              </p>
            </div>
          )}
        </div>

        <style>{`
          /* hide scrollbar buttons */
          ::-webkit-scrollbar-button { display: none; height: 0; width: 0; }
          /* overall width of the scrollbar */
          ::-webkit-scrollbar { width: 4px; height: 4px; }
          /* track is transparent so only the thumb (line) is visible */
          ::-webkit-scrollbar-track { background: transparent; }
          /* thumb is a slim gray line (no heavy rounding) */
          ::-webkit-scrollbar-thumb {
            background-color: #4b5563;
            border-radius: 2px;
            min-height: 20px;
          }
          ::-webkit-scrollbar-thumb:hover { background-color: #6b7280; }
        `}</style>
      </div>
    </div>
  );
}
