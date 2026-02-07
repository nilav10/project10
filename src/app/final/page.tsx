// src/app/final/page.tsx
"use client";

import Image from "next/image";
import HeartFadeWrapper from "@/components/HeartFadeWrapper";

export default function FinalPage() {
  return (
    <HeartFadeWrapper>
      {/* CONTAINER */}
      <div className="flex flex-col items-center gap-6">
        {/* IMAGE */}
        <Image
          src="/gif1.gif"
          alt="Love gif"
          width={220}
          height={220}
          unoptimized
          className="rounded-2xl "
        />

        {/* TEXT */}
        <div className="text-[#7a004f] text-lg md:text-xl leading-relaxed text-center">
          <span className="block mb-5 font-semibold text-xl md:text-2xl text-[#fb08a2]">
            Happy Valentine’s Day, my pretty boy 💕
          </span>

          <p>
            Some feelings don’t need counting,
            <br />
            because they have no end.
            <br />
            That’s how I love you — endlessly, quietly, deeply.
          </p>

          <br />

          <p>
            You are so important to me,
            <br />
            in ways words can barely hold.
            <br />
            Your presence feels like comfort,
            <br />
            your smile feels like home.
          </p>

          <br />

          <p>
            I love meeting you,
            <br />
            I love the moments with you,
            <br />
            and I love the way my heart always waits for you.
          </p>

          <br />

          <p>
            Some people matter in moments,
            <br />
            but you matter in my forever.
            <br />
            That’s how my heart holds you 💖
          </p>
        </div>
      </div>
    </HeartFadeWrapper>
  );
}
