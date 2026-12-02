import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  AudioWaveform,
} from "lucide-react";

import Countdown from "./Countdown";

export default function Hero() {
  return (
    <section className="event-hero">

      <div className="hero-background">
        <Image
          src="/images/hero-optimized.webp"
          alt="Conceptual professional outdoor audio demonstration"
          fill
          preload
          sizes="100vw"
          className="hero-image"
        />
      </div>

      <div className="hero-overlay" />
      <div className="hero-grid-pattern" />
      <div className="hero-glow" />

      <div className="site-container hero-container">

        <div className="hero-content">

          <div className="event-eyebrow">
            <span className="pulse-dot" />
            NATRAJ AUDIO & LIGHTS PRESENTS
          </div>

          <div className="hero-brand-title">
            AUDIOTRACK PROFESSIONAL
          </div>

          <h1 className="hero-title">
            LIVE OUTDOOR
            <span>DEMO.</span>
          </h1>

          <div className="hero-live-label">
            <AudioWaveform size={24} />
            LIVE SOUND
            <span className="label-dot" />
            LIVE SINGING
          </div>

          <div className="hero-marathi">
            साउंड फक्त ऐकू नका...
            <strong>तो प्रत्यक्ष अनुभवा!</strong>
          </div>

          <p className="hero-description">
            डीजे, साउंड सिस्टीम आणि इव्हेंट व्यावसायिकांसाठी
            प्रोफेशनल साउंडची ताकद प्रत्यक्ष अनुभवण्याची
            एक खास संधी.
          </p>

          <div className="hero-event-details">

            <div className="hero-detail">
              <CalendarDays size={25} />
              <div>
                <small>EVENT DATE</small>
                <strong>13 डिसेंबर 2026</strong>
              </div>
            </div>

            <div className="hero-detail">
              <Clock size={25} />
              <div>
                <small>EVENT TIME</small>
                <strong>10 AM – 6 PM</strong>
              </div>
            </div>

            <div className="hero-detail">
              <MapPin size={25} />
              <div>
                <small>EVENT VENUE</small>
                <strong>साई सम्राट लॉन्स, सातारा</strong>
              </div>
            </div>

          </div>

          <div className="hero-actions">
            <Link
              href="/register"
              className="primary-register"
            >
              <Ticket size={25} />
              REGISTER FOR FREE
              <ArrowUpRight size={22} />
            </Link>

            <p className="registration-note">
              मोफत नोंदणी · डिजिटल QR Entry Pass
            </p>
          </div>

          <Countdown />

        </div>

      </div>

      <div className="concept-label">
        Conceptual Event Visual
      </div>

    </section>
  );
}