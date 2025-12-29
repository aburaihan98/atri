import { useEffect } from "react";
import { useAnimation, motion } from "framer-motion";

export default function GlowBlob({
  top,
  bottom,
  left,
  right,
  size = 12,
  color = "#C4EE18",
}) {
  const controls = useAnimation();

  const glowAnimation = {
    scale: [0.6, 6, 9],
    opacity: [0, 0.35, 0],
    transition: {
      duration: 5,
      times: [0, 0.5, 1],
      ease: "linear",
      repeat: Infinity,
    },
  };

  useEffect(() => {
    controls.start(glowAnimation);
  }, [controls]);

  const positionStyles = {};
  if (top !== undefined) positionStyles.top = top;
  if (bottom !== undefined) positionStyles.bottom = bottom;
  if (left !== undefined) positionStyles.left = left;
  if (right !== undefined) positionStyles.right = right;

  return (
    <motion.span
      className="absolute rounded-full pointer-events-none "
      style={{
        ...positionStyles,
        width: size,
        height: size,
        backgroundColor: color,
      }}
      initial={{
        scale: 0.6,
        opacity: 0,
        boxShadow: "0 0 0 0 rgba(196,238,24,0)",
      }}
      animate={controls}
    />
  );
}
