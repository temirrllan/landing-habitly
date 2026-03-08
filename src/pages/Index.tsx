import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ScreenshotsSection from "@/components/ScreenshotsSection";
import VideoSection from "@/components/VideoSection";
import FAQSection from "@/components/FAQSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { initScrollDepthTracking } from "@/lib/analytics";

const Index = () => {
  useEffect(() => {
    return initScrollDepthTracking();
  }, []);
  return (
    <>
      <Helmet>
        <title>Habitly — Трекер привычек в Telegram | Формируй полезные привычки</title>
        <meta
          name="description"
          content="Habitly — бесплатный трекер привычек в Telegram. Создавай привычки, отслеживай прогресс, соревнуйся с друзьями. Начни прямо сейчас!"
        />
        <meta name="keywords" content="трекер привычек, telegram, привычки, habit tracker, telegram mini app, habitly" />
        <meta property="og:title" content="Habitly — Трекер привычек в Telegram" />
        <meta property="og:description" content="Бесплатный трекер привычек прямо в Telegram. Создавай, отслеживай, достигай!" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://landing.eventmate.asia" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Что такое Habitly?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Habitly — это трекер привычек, который работает как Telegram Mini App. Вам не нужно скачивать отдельное приложение — просто откройте бота @CheckHabitlyBot и начните формировать полезные привычки."
                }
              },
              {
                "@type": "Question",
                "name": "Habitly бесплатный?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Да! Основной функционал полностью бесплатен. Вы можете создавать привычки, отслеживать прогресс и приглашать друзей без оплаты. Также доступны специальные пакеты привычек великих людей."
                }
              },
              {
                "@type": "Question",
                "name": "Как начать пользоваться?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Откройте Telegram, найдите бота @CheckHabitlyBot или перейдите по ссылке на нашем сайте. Нажмите «Start» — и вы уже в приложении. Никакой регистрации не требуется!"
                }
              },
              {
                "@type": "Question",
                "name": "Можно ли отслеживать привычки с друзьями?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Конечно! Вы можете приглашать друзей к своим привычкам, поддерживать друг друга и видеть прогресс каждого участника."
                }
              },
              {
                "@type": "Question",
                "name": "Что такое страйки и серии?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Страйк — это количество дней подряд, когда вы выполняли привычку. Habitly отслеживает дневные, недельные, месячные и годовые серии."
                }
              },
              {
                "@type": "Question",
                "name": "Что такое специальные пакеты привычек?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Это наборы привычек, вдохновлённые распорядком дня великих людей — Эйнштейна, Леонардо да Винчи и других. Попробуйте жить как гений!"
                }
              }
            ]
          })}
        </script>
      </Helmet>

      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ScreenshotsSection />
        <VideoSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
