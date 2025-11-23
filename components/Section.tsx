"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PropsWithChildren } from "react";

type SectionProps = PropsWithChildren<{
  id?: string;
  time?: string;
  title: string;
  align?: "left" | "right";
}>;

export default function Section({ id, time, title, align = "left", children }: SectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const fromX = align === "left" ? -24 : 24;
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="grid-two">
          <div>
            {time && <span className="timecode">{time}</span>}
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
              viewport={{ once: true, amount: 0.6 }}
            >
              {title}
            </motion.h2>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, x: fromX }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1], delay: 0.05 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              {children}
            </motion.p>
          </div>
          <div>
            <motion.div
              className="card"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -fromX }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1], delay: 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="beat">Scene Notes</div>
              <div style={{ height: 8 }} />
              <p style={{ margin: 0, color: "#c9c9d5" }}>
                Cinematic textures, slow heartbeat, fog drift, stone silhouette, parallax movement.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
