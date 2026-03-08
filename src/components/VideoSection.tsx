import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

const VIDEO_ID = "qonWPjzOmbE";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="video" className="py-20 md:py-28 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Смотри, как это <span className="text-gradient">работает</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Короткое видео о том, как Habitly помогает строить привычки
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-[9/16] max-w-xs md:max-w-sm mx-auto rounded-3xl overflow-hidden shadow-elevated bg-card max-h-[70vh]"
        >
          {VIDEO_ID && isPlaying ? (
            <iframe
              src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title="Habitly — трекер привычек в Telegram"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          ) : (
            <button
              onClick={() => { setIsPlaying(true); trackEvent("video_play"); }}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4 bg-hero-gradient cursor-pointer group"
              aria-label="Воспроизвести видео"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-10 h-10 text-primary-foreground ml-1" />
              </div>
              <p className="font-display font-bold text-lg text-primary-foreground">
                {VIDEO_ID ? "Нажми для просмотра" : "Видео скоро появится"}
              </p>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
