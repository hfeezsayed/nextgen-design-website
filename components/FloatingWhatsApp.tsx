"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function FloatingWhatsApp() {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [idle, setIdle] = useState(false);

  // Scroll based fade-in
  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, scale: 1 });
    }
  }, [isInView, controls]);

  // Idle pulse after 5s
  useEffect(() => {
    const timer = setTimeout(() => {
      setIdle(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.a
      ref={ref}
      href="https://wa.me/919867877061"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={controls}
      whileHover={{ scale: 1.12 }}
      transition={{ duration: 0.4 }}
      className="fixed right-6 bottom-[10%] z-50 group"
    >
      {/* Pulse Ring */}
      {idle && (
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
      )}

      {/* WhatsApp Button */}
      <div className="relative bg-[#25D366] text-white p-4 rounded-full shadow-xl">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* WhatsApp Chat Bubble */}
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />

          {/* Phone Symbol */}
          <path d="M8.5 8.5c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.6 1.1 1.5 2 2.6 2.6.2.1.4.1.6-.1l.7-.6c.2-.2.4-.2.7-.1l1.8.8c.3.1.4.3.4.5v.5c0 .3-.1.6-.6.8-.5.2-1.1.3-1.7.2-1.2-.2-2.6-.9-4-2.3-1.4-1.4-2.1-2.8-2.3-4-.1-.6 0-1.2.2-1.7z" />
        </svg>
      </div>

      {/* Tooltip */}
      <span
        className="
          absolute
          right-full
          mr-3
          top-1/2
          -translate-y-1/2
          whitespace-nowrap
          rounded-md
          bg-[#1f3d34]
          px-3
          py-1
          text-xs
          text-white
          opacity-0
          translate-x-2
          group-hover:opacity-100
          group-hover:translate-x-0
          transition
        "
      >
        Chat with us
      </span>
    </motion.a>
  );
}
