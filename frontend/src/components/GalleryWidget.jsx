import React, { useState, useRef } from "react";

const defaultImages = [
  "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?w=800&q=60&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?w=800&q=60&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=60&auto=format&fit=crop",
];

export default function GalleryWidget() {
  const [images, setImages] = useState(defaultImages);
  const [startIndex, setStartIndex] = useState(0);
  const fileRef = useRef();

  function handleAddImage(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const urls = files.map((f) => URL.createObjectURL(f));
    setImages((prev) => [...prev, ...urls]);
    e.target.value = "";
  }

  function prev() {
    setStartIndex((s) => Math.max(0, s - 1));
  }
  function next() {
    setStartIndex((s) => Math.min(images.length - 1, s + 1));
  }

  return (
    <div className="bg-card rounded-xl p-5 shadow-neu border border-transparent bg-gray-800 w-[600px] h-[330px] -mx-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative w-5 h-5 flex items-center justify-center mb-10">
            <div className="absolute inset-0 rounded-full border-2 border-gray-400"></div>

            <div className="absolute inset-1 rounded-full border-2 border-gray-400"></div>
            <div className="relative w-4 h-4 bg-gray-800 text-gray-300 flex items-center justify-center rounded-full shadow-inner">
              ?
            </div>
          </div>
          <div className="bg-black px-8 py-4 rounded-2xl text-white font-medium ">
            Gallery
          </div>
        </div>

        <div className="flex items-center gap-3 ">
          <label className="inline-flex items-center cursor-pointer">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleAddImage}
              className="hidden"
            />
            <span
              className="px-4 py-2 rounded-full text-sm text-gray-100 bg-gray-700
  border border-gray-500 
  shadow-[inset_2px_2px_6px_rgba(0,0,0,0.6),0_-2px_4px_rgba(255,255,255,0.3),0_2px_4px_rgba(255,255,255,0.3)]
  transition-all duration-300 cursor-pointer select-none"
            >
              + ADD IMAGE
            </span>
          </label>

          <button
            onClick={prev}
            className="w-10 h-10 rounded-full bg-[#2b2f32] flex items-center justify-center text-gray-500 hover:scale-105 transition-transform  border border-white/40 shadow-[0_0_10px_rgba(255,255,255,0.4)] text-2xl "
            aria-label="previous"
          >
            ←
          </button>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full bg-[#2b2f32] text-gray-500 flex items-center justify-center hover:scale-105 transition-transform  border border-white/40 shadow-[0_0_10px_rgba(255,255,255,0.4)] text-2xl"
            aria-label="next"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8">
        {images.slice(startIndex, startIndex + 3).map((src, idx) => (
          <div
            key={startIndex + idx}
            className="rounded-2xl overflow-hidden bg-[#1f2224] h-42 flex items-center justify-center 
                 transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_15px_rgba(255,255,255,0.2)]"
          >
            <img
              src={src}
              alt={`thumb-${idx}`}
              className="object-cover w-full h-full"
            />
          </div>
        ))}

        {Array.from({
          length: Math.max(0, 3 - Math.min(3, images.length - startIndex)),
        }).map((_, i) => (
          <div
            key={`ph-${i}`}
            className="rounded-2xl bg-[#222627] h-42 
                 transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_15px_rgba(255,255,255,0.15)]"
          />
        ))}
      </div>
    </div>
  );
}
