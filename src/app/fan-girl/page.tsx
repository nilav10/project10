//src/app/fan-girl/page.tsx
"use client";
import Image from "next/image";
import HeartFadeWrapper from "@/components/HeartFadeWrapper";
import { useRouter } from 'next/navigation'

export default function FanGirlPage() {
        const router = useRouter()
  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100 ">
      <HeartFadeWrapper>
        <div className="max-w-sm bg-[#ffb1db] rounded-2xl shadow-lg p-6 text-center space-y-5">
          {/* Text */}
          <p className="text-gray-700 text-lg font-medium">
            Hey man, I think you’ve got a fan girl😌
          </p>

          {/* Image */}
          <div className="relative w-full h-72 rounded-xl overflow-hidden">
            <Image
              src="/image3.png"
              alt="Fan girl"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Text */}
          <p className="text-gray-700">Do you wanna see her?</p>

          {/* Button */}
          <button
            onClick={() => router.push("/fangirl")}
            className="px-6 py-2 rounded-full bg-pink-500 text-white font-semibold hover:bg-pink-600 transition cursor-pointer"
          >
            Click here💗
          </button>
        </div>
      </HeartFadeWrapper>
    </div>
  );
}
