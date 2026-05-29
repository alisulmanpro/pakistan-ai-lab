"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RubikFont from "@/fonts/Rubil";
import Background from "./Background";
import { Button } from "../ui/button";
import Image from "next/image";
import Link from "next/link";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseSection() {
    /* ---------- GSAP Refs ---------- */
    const logoRef = useRef<HTMLDivElement>(null);
    const leftRef = useRef<HTMLSpanElement>(null);
    const rightRef = useRef<HTMLSpanElement>(null);
    const firstBtnRef = useRef<HTMLAnchorElement>(null);
    const secondBtnRef = useRef<HTMLAnchorElement>(null);
    const collabPlayRef = useRef<HTMLDivElement>(null);
    const collabTextRef = useRef<HTMLDivElement>(null);
    const collabWrapperRef = useRef<HTMLDivElement>(null);

    /* ---------- ANIMATIONS ---------- */
    useLayoutEffect(() => {
        if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: "power2.out", force3D: true },
            });

            // 1. Logo
            tl.fromTo(
                logoRef.current,
                { y: "120rem", opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 1.4 }
            );

            // 2. Subtitle words
            tl.addLabel("words", "+=0.4");
            tl.fromTo(
                leftRef.current,
                { x: "-120%", opacity: 0 },
                { x: 0, opacity: 1, duration: 1.1 },
                "words"
            );
            tl.fromTo(
                rightRef.current,
                { x: "120%", opacity: 0 },
                { x: 0, opacity: 1, duration: 1.1 },
                "words"
            );

            // 3. Collaboration: bounce scale (entry) – Slight offset for settle + ref check
            const collabElements = [collabPlayRef.current, collabTextRef.current];
            if (!collabElements.every(el => el)) {
                return;
            }
            tl.fromTo(
                collabElements,
                { scale: 0, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.7,
                    ease: "back.out(1.6)",
                    stagger: { amount: 0.1 }, // Explicit stagger for reliability

                },
                "words+=0.2" // Balanced offset: Quick but post-subtitles
            );

            // 4. Buttons – staggered
            tl.fromTo(
                [firstBtnRef.current, secondBtnRef.current],
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 },
                "+=0.1"
            );

            // ———————————————————————————————————————
            // FIXED Split: Delayed start for full entry visibility
            // ———————————————————————————————————————
            if (!collabWrapperRef.current) {
                console.warn("Collab wrapper ref missing"); // Debug
                return;
            }
            const splitTl = gsap.timeline({
                scrollTrigger: {
                    id: "collabSplit",
                    trigger: collabWrapperRef.current,
                    start: "top 80%", // Delayed: Triggers only when collab nears bottom (full view first)
                    end: "+=20%", // Smooth window for fast-scroll
                    scrub: true,
                    immediateRender: false,
                    pin: false, // Explicit: No pinning to avoid layout shifts
                    // markers: true, // Uncomment to see trigger lines

                },
            });

            splitTl.fromTo(collabPlayRef.current,
                { xPercent: 0 },
                { xPercent: -150, ease: "none" },
                0
            )
                .fromTo(collabTextRef.current,
                    { xPercent: 0 },
                    { xPercent: 150, ease: "none" },
                    0
                );

            // Refresh ScrollTrigger after animations (helps with dynamic layout)
            ScrollTrigger.refresh();
        });

        return () => ctx.revert();
    }, []);

    return (
        <section
            className="max-w-480 w-full md:space-y-14 p-10 md:p-20"
            role="banner"
            aria-label="Hero section: Artificial Intelligence Laboratory"
        >
            <Background aria-hidden="true" />

            <div>
                <div className="flex flex-col justify-center items-center w-full space-y-4 md:space-y-6">
                    {/* LOGO */}
                    <h1
                        ref={logoRef}
                        className="text-6xl md:text-9xl lg:text-[14.5rem] font-bold tracking-tight relative w-full aspect-[5/1] md:aspect-[6/1] lg:aspect-[8/1.4] overflow-hidden will-change-transform"
                        aria-labelledby="main-heading subtitle"
                    >
                        <Image
                            src="/pakistan.svg"
                            alt="Pakistan Artificial Intelligence Laboratory logo"
                            aria-describedby="subtitle"
                            className="object-contain"
                            fill
                            priority
                        />
                        <span id="main-heading" className="sr-only">
                            Artificial Intelligence Laboratory
                        </span>
                    </h1>

                    {/* SUBTITLE */}
                    {/* Subtitle — role="text" removed (non-standard); using aria-roledescription instead */}
                    <h2
                        id="subtitle"
                        className={`${RubikFont.className} antialiased flex flex-col sm:flex-row justify-between items-center w-full uppercase text-sm sm:text-base md:text-lg lg:text-3xl font-medium tracking-wide gap-1 sm:gap-2 text-white/90 -mt-2 md:-mt-4`}
                        aria-roledescription="subtitle"
                    >
                        <span ref={leftRef} className="inline-block will-change-transform">
                            Artificial Intelligence
                        </span>
                        <span ref={rightRef} className="inline-block will-change-transform">
                            Lab
                        </span>
                    </h2>
                </div>

                {/* ---------- BUTTONS ---------- */}
                <div className="my-4 flex flex-col sm:flex-row gap-3 justify-start w-full">
                    <Button
                        asChild
                        className="bg-white text-black hover:bg-gray-200 active:scale-95 focus-visible:ring-2 focus-visible:ring-white w-full sm:w-fit px-10 h-12 sm:h-14 will-change-transform transition-all"
                    >
                        <Link ref={firstBtnRef} href="/services">What we deliver</Link>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="bg-transparent w-full sm:w-fit px-10 h-12 sm:h-14 hover:bg-white hover:text-black active:scale-95 focus-visible:ring-2 focus-visible:ring-white will-change-transform transition-all"
                    >
                        <Link ref={secondBtnRef} href="/contact">Let&apos;s talk</Link>
                    </Button>
                </div>
            </div>

            {/* ---------- COLLABORATION (bounce + scroll split) ---------- */}
            <div ref={collabWrapperRef} className="flex flex-col justify-center items-center md:flex-row md:justify-between md:items-end gap-10 overflow-visible">
                {/* Play button — wrapped in <button> for keyboard accessibility */}
                <div ref={collabPlayRef} className="will-change-transform">
                    <button
                        type="button"
                        aria-label="Play introductory video for Pakistan Artificial Intelligence Laboratory"
                        className="cursor-pointer bg-transparent border-none p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-full"
                    >
                        <Image
                            src="/play.svg"
                            alt=""
                            width={180}
                            height={180}
                            aria-hidden="true"
                        />
                    </button>
                </div>

                {/* Fixed: "Collaborate with Coming Soon" → structured collaboration block */}
                <div ref={collabTextRef} className="flex flex-col items-center md:flex-row gap-1 md:gap-5 will-change-transform mb-10" id="collaboration-heading">
                    <p className="text-center md:text-right">
                        <span className="block">In Collaboration With</span>
                    </p>
                    <hr className="border h-20 hidden md:block" aria-hidden="true" />
                    <Image src="/nevtec-logo.png" alt="NAVTTC — National Vocational and Technical Training Commission" width={100} height={100} />
                </div>
            </div>
        </section>
    );
}
