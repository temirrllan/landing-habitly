import slothLogo from "@/assets/sloth-logo.png";

const TELEGRAM_LINK = "https://t.me/CheckHabitlyBot";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src={slothLogo} alt="Habitly" className="w-8 h-8 rounded-lg" />
          <span className="font-display font-bold">Habitly</span>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          Трекер привычек в Telegram • {new Date().getFullYear()} Habitly
        </p>
        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-primary hover:underline"
        >
          @CheckHabitlyBot
        </a>
      </div>
    </footer>
  );
};

export default Footer;
