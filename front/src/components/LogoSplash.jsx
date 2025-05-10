import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import compta from "../assets/compta.jpg"; // adjust path if needed

export default function LogoSplash({ children }) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 3000); // splash duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-white overflow-hidden">
      {/* Splash Screen */}
      {!showContent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1.1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 flex items-center justify-center z-50 bg-white"
        >
          <motion.img
            src={compta}
            alt="compta"
            initial={{ y: 0 }}
            animate={{ y: "-100%" }}
            transition={{ delay: 1.5, duration: 1, ease: "easeInOut" }}
            className="w-40 h-40 object-contain"
          />
        </motion.div>
      )}

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        className={`${showContent ? "block" : "hidden"}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
