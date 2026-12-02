"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}

export function BentoCard({
  children,
  className = "",
  delay = 0,
  id,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || !cardRef.current) return;
    cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.section
      ref={cardRef}
      id={id}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`bento-card overflow-hidden rounded-3xl p-6 sm:p-7 ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.section>
  );
}
