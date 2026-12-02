import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  Navigation,
} from "lucide-react";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Sai Samrat Lawns, Rahimatpur Road, Kodoli, Satara, Maharashtra"
  );

export default function EventVenue() {

  return (
    <section className="event-section" id="venue">

      <div className="site-container">

        <div className="event-section-heading">

          <span className="event-section-eyebrow">
            SAVE THE DATE
          </span>

          <h2>
            भेटूया <span>साताऱ्यात!</span>
          </h2>

        </div>

        <div className="event-venue-card">

          <div className="venue-date-block">

            <span>DECEMBER 2026</span>

            <strong>13</strong>

            <h3>SUNDAY</h3>

            <p>FREE ENTRY</p>

          </div>

          <div className="venue-information">

            <div className="venue-detail">

              <CalendarDays size={24} />

              <div>
                <small>कार्यक्रमाची तारीख</small>
                <strong>रविवार, 13 डिसेंबर 2026</strong>
              </div>

            </div>

            <div className="venue-detail">

              <Clock size={24} />

              <div>
                <small>कार्यक्रमाची वेळ</small>
                <strong>
                  सकाळी 10 ते संध्याकाळी 6
                </strong>
              </div>

            </div>

            <div className="venue-detail">

              <MapPin size={24} />

              <div>

                <small>कार्यक्रमाचे ठिकाण</small>

                <strong>साई सम्राट लॉन्स</strong>

                <p>
                  रहिमतपूर रोड, कोडोली, सातारा.
                </p>

              </div>

            </div>

            <div className="venue-detail">

              <Phone size={24} />

              <div>
                <small>अधिक माहितीसाठी संपर्क</small>

                <a href="tel:+919890730060">
                  +91 98907 30060
                </a>
              </div>

            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="venue-map-button"
            >
              <Navigation size={19} />
              Google Maps वर पाहा
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}