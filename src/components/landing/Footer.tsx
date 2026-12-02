import Image from "next/image";
import { Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {

  return (
    <footer className="event-footer">

      <div className="site-container">

        <div className="event-footer-main">

          <div className="footer-organizer">

            <span>ORGANIZED BY</span>

            <Image
              src="/logos/natraj-logo.webp"
              alt="Natraj Audio & Lights"
              width={180}
              height={90}
              unoptimized
            />

            <p>Natraj Audio & Lights</p>

          </div>

          <div className="footer-contact">

            <h3>Event Information</h3>

            <a href="tel:+919890730060">
              <Phone size={17} />
              +91 98907 30060
            </a>

            <p>
              <MapPin size={17} />
              Sai Samrat Lawns, Satara
            </p>

          </div>

          <div className="footer-agency">

            <span>DESIGNED & DEVELOPED BY</span>

            <Image
              src="/logos/sparkle-logo.png"
              alt="Sparkle Creative Digital Media"
              width={150}
              height={70}
              unoptimized
            />

            <p>The Spark Behind Your Brand.</p>

          </div>

        </div>

        <div className="event-footer-bottom">

  <p>
    © 2026 Natraj Audio & Lights.
    All rights reserved.
  </p>

  <Link
    href="/privacy"
    className="footer-privacy-link"
  >
    Privacy Policy | गोपनीयता धोरण
  </Link>

</div>

      </div>

    </footer>
  );
}