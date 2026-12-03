import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  Phone,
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

          <Link
            href="/"
            className="registration-back"
          >
            <ArrowLeft size={18} />
            मुख्य पृष्ठ
          </Link>

          <div className="mobile-registration-intro">

            <span> AUDIOTRACK PROFESSIONAL </span>

            <h1>मोफत नोंदणी</h1>

            <p>
              Live Outdoor Demo · सातारा
            </p>

            <div className="mobile-event-summary">

              <CalendarDays size={17} />

              13 डिसेंबर 2026

              <span>·</span>

              सकाळी 10 ते संध्याकाळी 6

            </div>

          </div>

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
                प्रोफेशनल साउंड सिस्टीमचा प्रत्यक्ष
                अनुभव घेण्याची एक खास संधी.
              </p>

              <div className="registration-event-cards">

                <div className="registration-event-card">

                  <CalendarDays />

                  <div>
                    <small>कार्यक्रमाची तारीख</small>
                    <strong>
                      रविवार, 13 डिसेंबर 2026
                    </strong>
                  </div>

                </div>

                <div className="registration-event-card">

                  <Clock />

                  <div>
                    <small>कार्यक्रमाची वेळ</small>
                    <strong>
                      सकाळी 10 ते संध्याकाळी 6
                    </strong>
                  </div>

                </div>

                <div className="registration-event-card">

                  <MapPin />

                  <div>
                    <small>कार्यक्रमाचे ठिकाण</small>
                    <strong>साई सम्राट लॉन्स</strong>
                    <p>
                      रहिमतपूर रोड, कोडोली, सातारा
                    </p>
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
                  डिजिटल प्रवेश पास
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

            <section
              id="registration-form"
              className="registration-panel"
            >

              <div className="registration-panel-heading">

                <div className="registration-ticket-icon">
                  <Ticket size={28} />
                </div>

                <h2>आपली माहिती भरा</h2>

                <p>
                  नोंदणी पूर्ण करा आणि मोफत
                  डिजिटल प्रवेश पास मिळवा.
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