import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  Phone,
  ShieldCheck,
  QrCode,
} from "lucide-react";

import Header from "@/components/landing/Header";

import RegistrationForm from
  "@/components/registration/RegistrationForm";

export default function RegisterPage() {
  return (
    <>
      <Header />

      <main className="registration-page">

        <div className="registration-background" />

        <div className="site-container">

          <Link href="/" className="registration-back">
            <ArrowLeft size={18} />
            मुख्य पृष्ठावर जा
          </Link>

          <div className="registration-layout">

            <aside className="registration-event-info">

              <div className="registration-eyebrow">
                <span className="pulse-dot" />
                FREE EVENT REGISTRATION
              </div>

              <p className="registration-brand">
                AUDIOTRACK PROFESSIONAL
              </p>

              <h1 className="registration-event-title">
                LIVE OUTDOOR
                <span>DEMO.</span>
              </h1>

              <p className="registration-live">
                LIVE SOUND · LIVE SINGING
              </p>

              <h2 className="registration-marathi">
                आजच आपली मोफत नोंदणी करा!
              </h2>

              <p className="registration-description">
                प्रोफेशनल साउंड सिस्टीमचा प्रत्यक्ष अनुभव
                घेण्यासाठी आणि Audio Industry मधील
                व्यावसायिकांशी संवाद साधण्यासाठी
                ही खास संधी.
              </p>

              <div className="registration-event-cards">

                <div className="registration-event-card">
                  <CalendarDays />
                  <div>
                    <small>EVENT DATE</small>
                    <strong>रविवार, 13 डिसेंबर 2026</strong>
                  </div>
                </div>

                <div className="registration-event-card">
                  <Clock />
                  <div>
                    <small>EVENT TIME</small>
                    <strong>सकाळी 10 ते संध्याकाळी 6</strong>
                  </div>
                </div>

                <div className="registration-event-card">
                  <MapPin />
                  <div>
                    <small>EVENT VENUE</small>
                    <strong>साई सम्राट लॉन्स</strong>
                    <p>रहिमतपूर रोड, कोडोली, सातारा</p>
                  </div>
                </div>

              </div>

              <div className="registration-benefits">

                <div>
                  <Ticket size={23} />
                  मोफत प्रवेश
                </div>

                <div>
                  <QrCode size={23} />
                  Digital QR Pass
                </div>

                <div>
                  <ShieldCheck size={23} />
                  Secure Registration
                </div>

              </div>

              <a
                href="tel:+919890730060"
                className="registration-contact"
              >
                <Phone size={20} />
                मदतीसाठी: 9890730060
              </a>

            </aside>

            <section className="registration-panel">

              <div className="registration-panel-heading">

                <div className="registration-ticket-icon">
                  <Ticket size={30} />
                </div>

                <h2>EVENT REGISTRATION</h2>

                <p>
                  कृपया खालील माहिती भरून आपली
                  नोंदणी पूर्ण करा.
                </p>

              </div>

              <RegistrationForm />

            </section>

          </div>

          <footer className="registration-footer">
            Organized by Natraj Audio & Lights
            <span>
              Designed & Developed by Sparkle Creative
            </span>
          </footer>

        </div>

      </main>
    </>
  );
}