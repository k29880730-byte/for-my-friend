"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

const paragraphs = [
 "Happy Friendship Day, Shivam! 💙

Tu bohot accha hai. Tune social media par sabse zyada meri help ki hai. Jab bhi mujhe koi problem hoti hai, main sabse pehle tere paas hi aati hu, kyunki mujhe hamesha lagta hai ki tu kisi Spider-Man ki tarah mujhe har problem se bahar nikal lega.

Lekin ab lagta hai ki Spider-Man khud kisi problem me hai, aur shayad use bhi meri help ki zarurat hai.

Mujhe pata hai ki tu kisi badi problem se guzar raha hai aur us wajah se pareshan hai. Bas tu pareshan mat ho. Tere jaise acche insaano ke saath hamesha accha hi hota hai. Bhagwan kabhi acche logon ka bura nahi karte.

Aur jo bhi pareshani ho, mujhse share kar. Ho sakta hai main teri problem theek na kar paun, lekin main itna zarur chahti hu ki meri baaton se tujhe thoda better feel ho.

Tujhe shayad pata bhi nahi hai, lekin iss duniya me bohot log tujhe pyar karte hain. Tu bohot logon ke chehre par hasi laata hai. Isliye tu khud itna dukhi nahi reh sakta.

Main dil se Bhagwan se pray karungi ki teri life me sab kuch accha ho, tu hamesha khush rahe aur har mushkil se bahar nikal aaye.

Aur last me... main sach me bohot lucky hu ki mujhe tere jaisa dost mila. Thank you for always being there. 💙

— Your Friend ⭐."
];

export default function EnvelopeLetter() {
  const [opened, setOpened] = useState(false);

  if (!opened) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">

        <div className="relative">

          <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative h-[260px] w-[420px]">

            {/* Envelope */}

            <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-white to-cyan-100 shadow-xl" />

            <div
              className="absolute left-0 bottom-0 h-full w-1/2 bg-cyan-100"
              style={{
                clipPath: "polygon(0 0,100% 50%,0 100%)",
              }}
            />

            <div
              className="absolute right-0 bottom-0 h-full w-1/2 bg-cyan-100"
              style={{
                clipPath: "polygon(100% 0,0 50%,100% 100%)",
              }}
            />

            <div
              className="absolute bottom-0 h-[150px] w-full bg-cyan-200"
              style={{
                clipPath: "polygon(0 100%,50% 0,100% 100%)",
              }}
            />

            <div
              className="absolute top-0 h-[150px] w-full bg-cyan-300"
              style={{
                clipPath: "polygon(0 0,100% 0,50% 100%)",
              }}
            />

            {/* Button */}

            <button
              type="button"
              onClick={() => setOpened(true)}
              className="absolute left-1/2 top-[95px] z-20 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <ShieldCheck
                size={34}
                className="text-white"
              />
            </button>

          </div>

          <p className="mt-8 text-center text-cyan-300">
            💙 Click the Seal 💙
          </p>

        </div>
      </div>
    );
  }  return (
    <div className="mx-auto w-full max-w-5xl">

      <div className="rounded-[36px] border border-cyan-200 bg-white p-8 shadow-2xl md:p-14">

        <h2 className="text-center text-4xl font-black text-slate-800 md:text-5xl">
          Happy Friendship Day 💙
        </h2>

        <p className="mt-3 text-center text-xl text-cyan-600">
          For Shivam
        </p>

        <div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        <div className="mt-10 space-y-7">

          <h3 className="text-2xl font-bold text-slate-800">
            Dear Shivam,
          </h3>

          {paragraphs.map((text, index) => (
            <p
              key={index}
              className="text-lg leading-9 text-slate-700"
            >
              {text}
            </p>
          ))}

        </div>

        <div className="mt-14 border-t border-cyan-200 pt-8">

          <p className="text-lg text-slate-600">
            With lots of love,
          </p>

          <h2 className="mt-2 bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-4xl font-black text-transparent">
            Your Friend 💙
          </h2>

        </div>

      </div>

    </div>
  );
}