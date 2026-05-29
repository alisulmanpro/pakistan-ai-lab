"use client";

import React, { JSX, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Button } from "./button";
import { IoMdMenu } from "react-icons/io";
import Link from "next/link";

type NavLink = { label: string; href: string };

export default function Navbar(): JSX.Element {
    const links: NavLink[] = [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Contact", href: "/contact" },
    ];

    const [open, setOpen] = useState<boolean>(false);
    const [isAnimating, setIsAnimating] = useState<boolean>(false);
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
    const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

    const containerRef = useRef<HTMLDivElement | null>(null);
    const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

    useEffect(() => {
        const onResize = () => {
            if (hoveredIdx == null) return;
            updateIndicator(hoveredIdx, true);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [hoveredIdx]);

    useEffect(() => {
        setIndicator({ left: 0, width: 0, visible: false });
    }, []);

    useEffect(() => {
        console.log(open)
        if (open) return; // only when closing
        setIsAnimating(true);
        const timeout = setTimeout(() => setIsAnimating(false), 320);
        return () => clearTimeout(timeout);
    }, [open]);

    const handleToggle = () => {
        // instantly remove rounded-full when opening
        if (!open) setIsAnimating(true);
        setOpen((prev) => !prev);
    };

    function updateIndicator(idx: number, show = true) {
        const container = containerRef.current;
        const el = linkRefs.current[idx];
        if (!container || !el) return;
        const cRect = container.getBoundingClientRect();
        const eRect = el.getBoundingClientRect();
        setIndicator({ left: eRect.left - cRect.left, width: eRect.width, visible: show });
    }

    function handleNavLeave() {
        setHoveredIdx(null);
        setIndicator((s) => ({ ...s, visible: false }));
    }

    const borderClass = clsx({
        "rounded-xl": open || isAnimating,
        "rounded-full": !open && !isAnimating,
    });

    return (
        <nav aria-label="Main navigation">
            <div
                className={clsx(
                    "relative mx-auto max-w-4xl bg-white/8 backdrop-blur-md border border-white/20 shadow-lg",
                    borderClass
                )}
                style={{ WebkitBackdropFilter: "blur(8px)", backdropFilter: "blur(8px)" }}
            >
                <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-4">
                    {/* branding */}
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-lg md:text-xl font-semibold tracking-wide">
                            <span className="select-none">PAK AI LAB</span>
                        </Link>
                    </div>

                    {/* nav + indicator (desktop) */}
                    <div
                        className="hidden md:flex md:items-center md:gap-6 md:ml-6 relative"
                        ref={containerRef}
                        onMouseLeave={handleNavLeave}
                        onBlur={(e) => {
                            if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
                                handleNavLeave();
                            }
                        }}
                    >
                        <div className="flex items-center gap-6 group">
                            {links.map((lnk, i) => (
                                <Link
                                    key={lnk.label}
                                    href={lnk.href}
                                    ref={(el) => {
                                        linkRefs.current[i] = el;
                                    }}
                                    onMouseEnter={() => {
                                        setHoveredIdx(i);
                                        updateIndicator(i, true);
                                    }}
                                    onFocus={() => {
                                        setHoveredIdx(i);
                                        updateIndicator(i, true);
                                    }}
                                    onMouseLeave={() => {
                                        setHoveredIdx(null);
                                        setIndicator((s) => ({ ...s, visible: false }));
                                    }}
                                    onBlur={() => {
                                        setHoveredIdx(null);
                                        setIndicator((s) => ({ ...s, visible: false }));
                                    }}
                                    className="relative z-10 text-sm md:text-base px-1 py-2 transition-colors duration-200 hover:text-white opacity-100 group-hover:opacity-60 hover:opacity-100 focus:opacity-100"
                                >
                                    {lnk.label}
                                </Link>
                            ))}
                        </div>

                        {/* animated indicator bar (white) */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute left-0 right-0 bottom-0 h-1 overflow-hidden"
                            style={{ transform: "translateZ(0)" }}
                        >
                            <div
                                className="absolute bottom-0 h-1 rounded-full bg-white shadow-md transition-all duration-200 ease-out"
                                style={{
                                    left: indicator.left,
                                    width: indicator.width,
                                    opacity: indicator.visible ? 1 : 0,
                                }}
                            />
                        </div>
                    </div>

                    {/* mobile controls */}
                    <div className="flex items-center gap-3 md:hidden">
                        <button
                            onClick={handleToggle}
                            aria-label="Toggle navigation menu"
                            aria-expanded={open}
                            className="relative z-20 inline-flex items-center justify-center rounded-md p-2 text-sm ring-0 focus:outline-none focus:ring-2 focus:ring-white/30"
                        >
                            <IoMdMenu className={`size-6 transform transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
                        </button>
                        <Button asChild className="hidden sm:inline-flex bg-white text-black hover:bg-gray-200 active:scale-95 transition-all rounded-full cursor-pointer">
                            <Link href="/contact">Let&apos;s Talk</Link>
                        </Button>
                    </div>

                    {/* desktop CTA */}
                    <div className="hidden md:block">
                        <Button asChild className="bg-white border border-transparent text-black hover:bg-black hover:text-white hover:border-white active:scale-95 transition-all rounded-full cursor-pointer">
                            <Link href="/contact">Let&apos;s Talk</Link>
                        </Button>
                    </div>
                </div>

                {/* mobile menu panel */}
                <div
                    className={`md:hidden transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden ${open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                        }`}
                >
                    <div className="px-6 pb-6">
                        <div className="flex flex-col gap-3">
                            {links.map((lnk) => (
                                <Link
                                    key={lnk.label}
                                    href={lnk.href}
                                    className="block rounded-md px-3 py-2 text-base font-medium hover:bg-white/6"
                                    onClick={() => setOpen(false)}
                                >
                                    {lnk.label}
                                </Link>
                            ))}

                            {/* mobile CTA */}
                            <div className="pt-2">
                                <Button asChild className="w-full bg-white text-black hover:bg-gray-200 active:scale-95 transition-all rounded-full">
                                    <Link href="/contact" onClick={() => setOpen(false)}>Let&apos;s Talk</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
