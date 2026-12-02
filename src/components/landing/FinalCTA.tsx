import {
  Ticket,
  QrCode,
  CircleCheck,
} from "lucide-react";

import RegisterButton from "./RegisterButton";

export default function FinalCTA() {

  return (
    <section className="event-section">

      <div className="site-container">

        <div className="event-final-cta">

          <div className="final-cta-icon">
            <Ticket size={38} strokeWidth={1.5} />
          </div>

          <span className="event-section-eyebrow">
            FREE EVENT REGISTRATION
          </span>

          <h2>
            प्रोफेशनल साउंडचा
            <span> प्रत्यक्ष अनुभव घ्या!</span>
          </h2>

          <p>
            आजच आपली मोफत नोंदणी करा आणि
            कार्यक्रमासाठी Digital QR Pass मिळवा.
          </p>

          <RegisterButton />

          <div className="final-cta-benefits">

            <span>
              <CircleCheck size={17} />
              मोफत प्रवेश
            </span>

            <span>
              <QrCode size={17} />
              Digital QR Pass
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}