"use client";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function LenisScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2, // scroll smoothness
            smoothWheel: true,
            // smoothTouch: false, // removed as it's not a valid LenisOptions property
            easing: (t) => 1 - Math.pow(1 - t, 3), // custom easing curve
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy(); // clean up on unmount
        };
    }, []);

    return null;
}
