import logoBottom from "./assets/logo-bottom.svg";
import type { RefObject } from "react";

interface FooterProps {
  scrollContainerRef: RefObject<HTMLElement | null>;
}

export default function Footer({ scrollContainerRef }: FooterProps) {
  const scrollToTop = () => {
    const container = scrollContainerRef.current;

    if (container) {
      container.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <img className="logo-bottom" src={logoBottom} alt="Фаворит" />
      <p className="copy">&copy; 2022 ООО “Фаворит”</p>

      <button className="arrow-up" onClick={scrollToTop}>
        <svg
          className="arrow-icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 15L12 8L19 15"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </footer>
  );
}