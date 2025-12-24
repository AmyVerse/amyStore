"use client";

import { useCallback, useRef } from "react";
import ReactCanvasConfetti from "react-canvas-confetti";

interface ConfettiButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  drawerScoped?: boolean; // New prop for drawer-scoped confetti
}

export function ConfettiButton({
  children,
  className = "",
  onClick,
  drawerScoped = false,
  ...props
}: ConfettiButtonProps) {
  const confettiRef = useRef<((opts: any) => void) | null>(null);

  const fireConfetti = useCallback(
    (buttonElement: HTMLButtonElement) => {
      if (!confettiRef.current) return;

      if (drawerScoped) {
        // Find the drawer element (the main drawer container)
        const drawerElement = buttonElement.closest(".z-50") as HTMLElement;

        if (drawerElement) {
          const drawerRect = drawerElement.getBoundingClientRect();
          const screenWidth = window.innerWidth;
          const screenHeight = window.innerHeight;

          // Calculate the center of the drawer relative to the screen
          const drawerCenterX =
            (drawerRect.left + drawerRect.width / 2) / screenWidth;
          const drawerCenterY =
            (drawerRect.top + (2 * drawerRect.height) / 3) / screenHeight;

          confettiRef.current({
            particleCount: 150,
            spread: 70,
            startVelocity: 45,
            origin: { x: drawerCenterX, y: drawerCenterY },
            colors: [
              "#FF007F", // neon pink
              "#FF6A00", // bright orange
              "#FFD700", // bright yellow
              "#00FF00", // lime
              "#00FFFF", // cyan
              "#007BFF", // electric blue
              "#FF00FF", // magenta
            ],
          });
        } else {
          // Fallback to right side of screen if drawer not found
          confettiRef.current({
            particleCount: 150,
            spread: 90,
            startVelocity: 50,
            origin: { x: 0.8, y: 0.5 }, // Right side of screen
            colors: [
              "#FF007F", // neon pink
              "#FF6A00", // bright orange
              "#FFD700", // bright yellow
              "#00FF00", // lime
              "#00FFFF", // cyan
              "#007BFF", // electric blue
              "#FF00FF", // magenta
            ],
          });
        }
      } else {
        // Original button-centered confetti (like demo2)
        const rect = buttonElement.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = rect.top / window.innerHeight;

        confettiRef.current({
          particleCount: 100,
          spread: 70,
          startVelocity: 45,
          origin: { x, y },
          colors: [
            "#FF007F", // neon pink
            "#FF6A00", // bright orange
            "#FFD700", // bright yellow
            "#00FF00", // lime
            "#00FFFF", // cyan
            "#007BFF", // electric blue
            "#FF00FF", // magenta
          ],
        });
      }
    },
    [drawerScoped]
  );

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    fireConfetti(e.currentTarget);
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <>
      <ReactCanvasConfetti
        onInit={({ confetti }: { confetti: any }) => {
          confettiRef.current = confetti;
        }}
        style={{
          position: "fixed",
          pointerEvents: "none",
          width: "100%",
          height: "100%",
          top: 0,
          left: 0,
          zIndex: 1000,
        }}
      />
      <button
        onClick={handleClick}
        className={`px-6 py-3 text-white rounded-lg ${className}`}
        {...props}
      >
        {children}
      </button>
    </>
  );
}

export default ConfettiButton;
