"use client"

import RubikFont from "@/fonts/Rubil";
import Background from "./Background";
import { Button } from "../ui/button";
import Image from "next/image";

export default function ShowcaseSection() {
    return (
        <section
            className="max-w-7xl w-full md:space-y-14"
            role="banner"
            aria-label="Hero section: Artificial Intelligence Laboratory"
        >
            <Background aria-hidden="true" /> {/* Decorative; hides from screen readers */}

            <div>
                <div className="flex flex-col justify-center items-center w-full space-y-4 md:space-y-6">
                    <h1
                        className="text-6xl md:text-9xl lg:text-[14.5rem] font-bold tracking-tight"
                        aria-labelledby="main-heading subtitle"
                    >
                        <Image
                            src="/pakistan.svg"
                            alt="Pakistan Artificial Intelligence Laboratory logo"
                            width={1300}
                            height={100}
                            aria-describedby="subtitle"
                            priority // For above-fold LCP optimization
                        />
                        <span id="main-heading" className="sr-only">
                            Artificial Intelligence Laboratory
                        </span> {/* Invisible text for logo semantics */}
                    </h1>

                    <h2
                        id="subtitle"
                        className={`${RubikFont.className} antialiased flex flex-col sm:flex-row justify-between items-center w-full uppercase text-sm sm:text-base md:text-lg lg:text-3xl font-medium tracking-wide gap-1 sm:gap-2 text-white/90 -mt-2 md:-mt-4`}
                        role="text" // Explicit for flex spans
                    >
                        <span>Artificial Intelligence</span>
                        <span>Laboratory</span>
                    </h2>
                </div>

                <div className="my-4 space-x-3 space-y-3">
                    <Button
                        className="bg-white text-black hover:bg-gray-200 w-full md:w-fit px-10 md:h-14"
                        aria-label="Learn what we deliver – explore our services and outcomes"
                    >
                        What we deliver
                    </Button>
                    <Button
                        variant="outline"
                        className="bg-transparent w-full md:w-fit px-10 md:h-14"
                        aria-label="Start a conversation: Let's talk about collaboration"
                    >
                        Let&apos;s talk
                    </Button>
                </div>
            </div>

            <div
                className="flex flex-col justify-center items-center md:flex-row md:justify-between md:items-end gap-10"
                aria-labelledby="collaboration-heading"
            >
                <div>
                    <Image
                        src="/play.svg"
                        alt="Play intro video button"
                        width={180}
                        height={180}
                        role="button" // Makes it focusable/interactive
                        tabIndex={0}
                        aria-label="Play introductory video for Artificial Intelligence Laboratory"
                    />
                </div>

                <div
                    className="flex flex-col items-center md:flex-row gap-1 md:gap-5"
                    id="collaboration-heading"
                    role="text"
                >
                    <p>Collaborate with</p>
                    <hr className="border h-20 hidden md:block" aria-hidden="true" /> {/* Decorative line */}
                    <Image
                        src="/nevtec-logo.png"
                        alt="NAVTTC collaboration partner logo"
                        width={100}
                        height={100}
                        role="img"
                    />
                </div>
            </div>
        </section>
    )
}