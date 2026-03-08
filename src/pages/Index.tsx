import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ScreenshotsSection from "@/components/ScreenshotsSection";
import VideoSection from "@/components/VideoSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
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
        <link rel="canonical" href="https://habitly.app" />
      </Helmet>

      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ScreenshotsSection />
        <VideoSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
