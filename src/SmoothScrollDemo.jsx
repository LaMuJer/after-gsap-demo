import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function GSAPSimpleScroll() {
  useGSAP(() => {
    // Start with a base color
    gsap.set("body", { backgroundColor: "#111827" }); // slate-900

    // One timeline drives everything
    const tl = gsap.timeline({
      defaults: { ease: "power1.inOut" },
      scrollTrigger: {
        trigger: ".stage",
        start: "top top",
        end: "+=300%", // length of the scroll experience
        scrub: true,
        pin: true, // keep the box centered while we scroll
      },
    });

    // Rotate/scale the box while crossfading background colors
    tl.to(".box", {
      rotate: 360,
      scale: 1.15,
      duration: 1,
      ease: "power1.inOut",
    })
      .to("body", { backgroundColor: "#3b82f6", duration: 0.33 }, "<") // blue-500

      .to(".box", {
        rotate: 720,
        scale: 1.3,
        duration: 1,
        ease: "power1.inOut",
      })
      .to("body", { backgroundColor: "#10b981", duration: 0.33 }, "<") // emerald-500

      .to(".box", {
        rotate: 1080,
        scale: 1.45,
        duration: 1,
        ease: "power1.inOut",
      })
      .to("body", { backgroundColor: "#f59e0b", duration: 0.33 }, "<") // amber-500

      .to(".box", {
        rotate: 1440,
        scale: 1.6,
        duration: 1,
        ease: "power1.inOut",
      })
      .to("body", { backgroundColor: "#ef4444", duration: 0.33 }, "<"); // red-500
  });

  return (
    <div className="min-h-[300vh] font-sans text-white">
      {/* Intro spacer so you can scroll into the pinned stage */}
      <section className="h-dvh grid place-items-center text-xl/relaxed">
        <p className="text-3xl max-w-xl text-center">
          Scroll down — the box rotates while the background color changes.
        </p>
      </section>

      {/* Pinned stage (the only trigger) */}
      <section className="stage h-dvh grid place-items-center">
        <div
          className="box w-56 h-56 rounded-3xl shadow-2xl
                        bg-gradient-to-tr from-pink-500 via-orange-400 to-yellow-300"
        />
      </section>

      {/* Outro */}
      <section className="h-screen grid place-items-center opacity-80">
        <p className="text-3xl">That’s it✨</p>
      </section>
    </div>
  );
}
