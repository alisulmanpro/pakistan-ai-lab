"use client";

import { useEffect, useRef, useState } from "react";
import { googleMapEmbedUrl, site } from "@/data/site";

/** Google's map is heavy, so it loads only when the visitor gets near it. */
export function GoogleMap() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "200px" },
    );
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="map" data-testid="google-map">
      {visible && (
        <iframe
          src={googleMapEmbedUrl}
          title={`${site.name} on Google Maps`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
    </div>
  );
}
