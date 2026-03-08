import { motion } from "framer-motion";
import { Target, Users, TrendingUp, Flame, Star, Zap } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Создавай привычки",
    description: "Утренняя пробежка, чтение, вода — добавь что угодно и отслеживай каждый день",
  },
  {
    icon: Flame,
    title: "Серии и страйки",
    description: "Не ломай серию! Отслеживай дни, недели, месяцы и годовые страйки",
  },
  {
    icon: Users,
    title: "Привычки с друзьями",
    description: "Приглашай друзей, поддерживай друг друга и соревнуйся в дисциплине",
  },
  {
    icon: TrendingUp,
    title: "Прогресс и статистика",
    description: "Наглядная статистика по каждой привычке — видь свой рост каждый день",
  },
  {
    icon: Star,
    title: "Специальные пакеты",
    description: "Привычки великих людей — Эйнштейна, Да Винчи и других. Стань лучшей версией себя",
  },
  {
    icon: Zap,
    title: "Прямо в Telegram",
    description: "Никаких лишних приложений — открой бота и начни прямо сейчас",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Всё, что нужно для <span className="text-gradient">дисциплины</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Простой и мощный инструмент для формирования привычек
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="glass-card rounded-2xl p-6 hover:shadow-card transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
