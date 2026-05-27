import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Stethoscope, Code2 } from "lucide-react";

export default function SplashScreen({ onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        sessionStorage.setItem("splashDone", "true");
        window.dispatchEvent(new Event("splashDone"));
        onDone();
      }, 600);
    }, 3500);
    return () => clearTimeout(timer);
  }, [onDone]);

  // Try to persist splash state, but don't fail if storage is unavailable
  useEffect(() => {
    try {
      if (!visible && sessionStorage) {
        sessionStorage.setItem("splashShown", "true");
      }
    } catch (e) {
      console.warn("SessionStorage not available:", e);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          {/* Logo bounce */}
          <motion.div
            animate={{ y: [0, -22, 0, -12, 0, -6, 0] }}
            transition={{ duration: 1.4, ease: "easeInOut", times: [0, 0.2, 0.4, 0.6, 0.8, 0.9, 1] }}
            className="mb-6"
          >
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-xl">
              <Stethoscope className="w-12 h-12 text-primary-foreground" />
            </div>
          </motion.div>

          {/* Studio name */}
          <motion.h1
            className="font-heading text-3xl font-bold text-foreground text-center mb-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Studio Medico Lo Greco
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-base text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Studio di Medicina Generale
          </motion.p>

          {/* Developer credits */}
          <motion.div
            className="absolute bottom-8 text-center px-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <a
              href="mailto:logrecopietro.social@gmail.com"
              className="inline-flex flex-col items-center gap-2 group"
            >
              <div className="flex items-center gap-2 bg-primary/8 border border-primary/20 rounded-full px-4 py-2 group-hover:bg-primary/15 group-hover:border-primary/40 transition-all duration-300">
                <Code2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Pietro Lo Greco JR</span>
                <span className="text-xs text-muted-foreground">· Sviluppatore Web</span>
              </div>
              <span className="text-xs text-primary/70 group-hover:text-primary transition-colors duration-300 font-medium tracking-wide">
                logrecopietro.social@gmail.com
              </span>
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}