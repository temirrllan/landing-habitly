import { motion } from "framer-motion";
import screenWelcome from "@/assets/screen-welcome.png";
import screenHabits from "@/assets/screen-habits.png";
import screenProgress from "@/assets/screen-progress.png";
import screenFriends from "@/assets/screen-friends.png";
import screenPackages from "@/assets/screen-packages.png";

const screens = [
  { src: screenWelcome, alt: "Habitly — экран приветствия", label: "Начни легко" },
  { src: screenHabits, alt: "Habitly — отслеживание привычек", label: "Отслеживай" },
  { src: screenProgress, alt: "Habitly — прогресс", label: "Смотри прогресс" },
  { src: screenFriends, alt: "Habitly — друзья и страйки", label: "С друзьями" },
  { src: screenPackages, alt: "Habitly — специальные пакеты", label: "Пакеты привычек" },
];

const ScreenshotsSection = () => {
  return (
    <section id="screenshots" className="py-20 md:py-28 px-4 bg-section-gradient overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Как это <span className="text-gradient">выглядит</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Красивый и удобный интерфейс прямо в Telegram
          </p>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:justify-center md:flex-wrap">
          {screens.map((screen, i) => (
            <motion.div
              key={screen.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 snap-center w-56 md:w-48 lg:w-52"
            >
              <div className="rounded-3xl overflow-hidden shadow-elevated bg-card">
                <img
                  src={screen.src}
                  alt={screen.alt}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-center font-display font-bold text-sm mt-3 text-muted-foreground">
                {screen.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScreenshotsSection;
