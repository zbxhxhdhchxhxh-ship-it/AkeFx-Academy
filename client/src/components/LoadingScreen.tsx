import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
  videoUrl?: string; // Video URL (YouTube, MP4 link, local file)
  duration?: number; // Loading duration in milliseconds (default: 5000)
  showText?: boolean; // Show "Yuklanyapti..." text
}

export function LoadingScreen({ 
  onComplete, 
  videoUrl, 
  duration = 5000,
  showText = true 
}: LoadingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, duration);

    return () => clearTimeout(timer);
  }, [onComplete, duration]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-background z-50 flex items-center justify-center"
    >
      {videoUrl ? (
        // Video mode
        <div className="w-full h-full flex items-center justify-center bg-black">
          {videoUrl.includes("youtube") || videoUrl.includes("youtu.be") ? (
            // YouTube embed
            <iframe
              width="100%"
              height="100%"
              src={`${videoUrl}?autoplay=1&controls=0&modestbranding=1`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          ) : (
            // Local MP4 or other video
            <video
              autoPlay
              muted
              className="w-full h-full object-cover"
            >
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      ) : (
        // Default animated mode
        <div className="text-center space-y-6">
          {/* Loading spinner */}
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="w-3 h-3 rounded-full bg-primary"
              />
            ))}
          </div>

          {/* Loading text */}
          {showText && (
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-muted-foreground text-sm"
            >
              Yuklanyapti...
            </motion.p>
          )}
        </div>
      )}
    </motion.div>
  );
}
