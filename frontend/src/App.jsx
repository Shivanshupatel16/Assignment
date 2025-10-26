import React from "react";
import TabsWidget from "./components/TabsWidget";
import GalleryWidget from "./components/GalleryWidget";

export default function App() {
  return (
    <div className="min-h-screen p-8 bg-gray-900 flex justify-center">
      <div className="max-w-[1200px] w-full grid grid-cols-12 gap-10 items-start">
        <div
          className="col-span-12 md:col-span-7 bg-gray-700 rounded-4xl
             border border-gray-800 
             h-170 w-full flex items-center justify-center
             -ml-8 md:-ml-12 mt-6"
        >
          <p className="text-gray-500 text-lg">Left Section</p>
        </div>

        <div className="col-span-12 md:col-span-5 space-y-6">
          <TabsWidget />
          <div className="h-[3px] bg-gray-700 shadow-[0_0_6px_rgba(255,255,255,0.08)] rounded-full ml-18 " />

          <GalleryWidget />
          <div className="h-[3px] bg-gray-700 shadow-[0_0_6px_rgba(255,255,255,0.08)] rounded-full ml-18 " />
        </div>
      </div>
    </div>
  );
}
