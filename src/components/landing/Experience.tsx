import {
  Speaker,
  MicVocal,
  AudioLines,
  Users,
} from "lucide-react";

const experiences = [
  {
    icon: Speaker,
    title: "Live Sound Demo",
    description:
      "प्रोफेशनल साउंड सिस्टीमची क्षमता आणि साउंड क्वालिटीचा प्रत्यक्ष अनुभव.",
  },
  {
    icon: MicVocal,
    title: "Live Singing",
    description:
      "लाईव्ह गायनातून प्रोफेशनल ऑडिओ उपकरणांच्या कार्यक्षमतेचा अनुभव.",
  },
  {
    icon: AudioLines,
    title: "Audio Technology",
    description:
      "प्रोफेशनल स्पीकर्स आणि आधुनिक ऑडिओ टेक्नॉलॉजीची माहिती.",
  },
  {
    icon: Users,
    title: "Industry Networking",
    description:
      "साउंड आणि इव्हेंट क्षेत्रातील व्यावसायिकांशी संवाद साधण्याची संधी.",
  },
];

export default function Experience() {
  return (
    <section className="event-section" id="experience">

      <div className="site-container">

        <div className="event-section-heading">

          <span className="event-section-eyebrow">
            THE LIVE EXPERIENCE
          </span>

          <h2>
            या कार्यक्रमात काय
            <span> अनुभवता येईल?</span>
          </h2>

          <p>
            प्रोफेशनल साउंड टेक्नॉलॉजीचा
            प्रत्यक्ष अनुभव घेण्याची खास संधी.
          </p>

        </div>

        <div className="experience-grid">

          {experiences.map((item, index) => {

            const Icon = item.icon;

            return (
              <article
                className="experience-card"
                key={item.title}
              >

                <span className="experience-number">
                  0{index + 1}
                </span>

                <div className="experience-icon">
                  <Icon size={32} strokeWidth={1.5} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </article>
            );

          })}

        </div>

      </div>

    </section>
  );
}