import {
  Headphones,
  Speaker,
  CalendarDays,
  Store,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";

const audiences = [
  {
    icon: Headphones,
    title: "DJ Owners",
    description: "डीजे व्यवसायिक",
  },
  {
    icon: Speaker,
    title: "Sound System Owners",
    description: "साउंड सिस्टीम व्यावसायिक",
  },
  {
    icon: CalendarDays,
    title: "Event Organizers",
    description: "इव्हेंट आयोजक",
  },
  {
    icon: Store,
    title: "Audio Dealers",
    description: "ऑडिओ उपकरण विक्रेते",
  },
  {
    icon: SlidersHorizontal,
    title: "Sound Engineers",
    description: "साउंड इंजिनिअर्स",
  },
];

export default function Audience() {

  return (
    <section className="event-section audience-section">

      <div className="site-container audience-layout">

        <div className="audience-intro">

          <span className="event-section-eyebrow">
            WHO SHOULD ATTEND?
          </span>

          <h2>
            तुम्ही साउंड किंवा
            <span> इव्हेंट व्यवसायात आहात?</span>
          </h2>

          <p>
            नवीन ऑडिओ टेक्नॉलॉजी समजून घेण्यासाठी
            आणि आपल्या व्यवसायासाठी योग्य उपकरणांची
            माहिती मिळवण्यासाठी हा कार्यक्रम उपयुक्त ठरेल.
          </p>

          <div className="audience-highlight">
            PROFESSIONALS. TECHNOLOGY. CONNECTIONS.
          </div>

        </div>

        <div className="audience-list">

          {audiences.map((item) => {

            const Icon = item.icon;

            return (
              <article
                className="audience-card"
                key={item.title}
              >

                <div className="audience-icon">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <div className="audience-card-text">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

                <ArrowUpRight
                  size={18}
                  className="audience-arrow"
                />

              </article>
            );

          })}

        </div>

      </div>

    </section>
  );
}