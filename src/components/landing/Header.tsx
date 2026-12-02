import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Header() {
  return (
    <header className="event-header">
      <div className="site-container header-inner">

        <Link
          href="/"
          className="header-brands"
          aria-label="Event home"
        >
          <Image
            src="/logos/natraj-logo.webp"
            alt="Natraj Audio & Lights"
            width={200}
            height={90}
            className="natraj-logo"
          />

          <span className="brand-divider" />

          <Image
            src="/logos/audiotrack-logo.webp"
            alt="Audiotrack Professional"
            width={220}
            height={90}
            className="audiotrack-logo"
          />
        </Link>

        <Link href="/register" className="header-register">
          Register Now
          <ArrowUpRight size={18} />
        </Link>

      </div>
    </header>
  );
}