// src/app/fangirl/page.tsx
"use client";

import HeartFadeWrapper from "@/components/HeartFade";
import { useRouter } from "next/navigation";
import { IoHeartCircleSharp } from "react-icons/io5";
export default function FanGirlPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#f1cbe7] flex items-center justify-center ">
      <HeartFadeWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl w-full gap-10 items-center">
          {/* LEFT COLUMN */}
          <div className="flex justify-center slide-in-left">
            <img
              src="/image5.png"
              alt="Fan girl"
              className="w-full max-w-sm rounded-2xl "
            />
          </div>

          {/* RIGHT COLUMN */}
          <div className="slide-in-right flex flex-col items-center md:items-start text-center md:text-left gap-6">
            <img
              src="/image4.png"
              alt="Love"
              className="w-40 h-40 object-cover "
            />

            <h2 className="text-2xl font-semibold text-pink-700">
              Vera yaru naa dha 💗
            </h2>

            <p className="text-xl md:text-2xl text-pink-900 font-medium">
              Once Again Happy Valentine’s Day! <br />
              <span className="font-bold">mr babu 💕</span>
            </p>

            <button
              onClick={() => router.push("/final")}
              className="mt-8 px-6 py-3 bg-pink-500 text-white rounded-full shadow-lg hover:bg-pink-600 transition duration-300 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
            >
              <span>One last thing to see</span>
               <IoHeartCircleSharp className="text-white text-xl" />
            </button>
          </div>
        </div>
      </HeartFadeWrapper>
    </div>
  );
}
