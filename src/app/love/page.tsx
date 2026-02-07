// src/app/love/page.tsx
"use client";
import HeartFadeWrapper from "@/components/HeartFadeWrapper";
import { IoHeartCircleSharp } from "react-icons/io5";
import { useRouter } from "next/navigation";
export default function LovePage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-[#f1cbe7] flex items-center justify-center overflow-hidden">
      <HeartFadeWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 w-full  gap-10 items-center h-full">
          {/* IMAGE – from LEFT */}
          <div className="slide-in-left flex justify-center">
            <img src="/image1.png" alt="Love" className="w-full max-w-sm " />
          </div>

          {/* TEXT – from RIGHT */}
          <div className="slide-in-right text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-pink-700 leading-tight">
              Happy Valentine’s Day,{" "}
              <span className="text-pink-700">Babu💖!</span>
            </h1>
            <div className="flex justify-center md:justify-start">
              <button
                className="mt-8 px-6 py-3 bg-pink-500 text-white rounded-full shadow-lg hover:bg-pink-600 transition duration-300 cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
                onClick={() => router.push("/fan-girl")}
              >
                <span>Click here if you’re curious</span>
                <IoHeartCircleSharp className="text-white text-xl" />
              </button>
            </div>
          </div>
        </div>
      </HeartFadeWrapper>
    </div>
  );
}
