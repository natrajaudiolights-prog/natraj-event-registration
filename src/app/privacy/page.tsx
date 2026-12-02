import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ShieldCheck,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Natraj Audio & Lights",
  description:
    "Privacy policy for Audiotrack Professional Live Outdoor Demo registration.",
};

export default function PrivacyPage() {

  return (
    <main className="privacy-page">

      <div className="privacy-container">

        <Link href="/" className="privacy-back">
          <ArrowLeft size={18} />
          मुख्य पृष्ठावर जा
        </Link>

        <header className="privacy-header">

          <Image
            src="/logos/natraj-logo.webp"
            alt="Natraj Audio & Lights"
            width={180}
            height={90}
            unoptimized
          />

          <ShieldCheck size={42} />

          <span>DATA PRIVACY & PROTECTION</span>

          <h1>गोपनीयता धोरण</h1>

          <p>Privacy Policy</p>

        </header>

        <div className="privacy-content">

          <section>

            <h2>01. प्रस्तावना</h2>

            <p>
              ही वेबसाइट Natraj Audio & Lights
              आयोजित Audiotrack Professional Live
              Outdoor Demo या कार्यक्रमाच्या
              नोंदणी आणि व्यवस्थापनासाठी तयार
              करण्यात आली आहे.
            </p>

          </section>

          <section>

            <h2>02. कोणती माहिती संकलित केली जाते?</h2>

            <ul>
              <li>संपूर्ण नाव आणि मोबाइल नंबर</li>
              <li>व्यवसायाचे नाव आणि प्रकार</li>
              <li>गाव, शहर, तालुका आणि जिल्हा</li>
              <li>ऑडिओ उपकरणांमधील स्वारस्य</li>
              <li>नोंदणीचा स्रोत आणि वेळ</li>
              <li>QR Pass आणि उपस्थितीची नोंद</li>
              <li>ग्राहकाने दिलेली संमती</li>
            </ul>

          </section>

          <section>

            <h2>03. माहितीचा वापर</h2>

            <ul>
              <li>कार्यक्रमासाठी नोंदणी करण्यासाठी</li>
              <li>Digital QR Pass तयार करण्यासाठी</li>
              <li>कार्यक्रमातील प्रवेश व्यवस्थापनासाठी</li>
              <li>कार्यक्रमासंबंधी आवश्यक संपर्कासाठी</li>
              <li>उपस्थिती आणि नोंदणीचे विश्लेषण करण्यासाठी</li>
              <li>कार्यक्रमाचा अहवाल तयार करण्यासाठी</li>
            </ul>

          </section>

          <section>

            <h2>04. Marketing Communication</h2>

            <p>
              भविष्यातील उत्पादने, ऑफर्स आणि
              कार्यक्रमांबाबत प्रचारात्मक संदेश
              पाठवण्यासाठी स्वतंत्र संमती घेतली जाते.
              ही संमती देणे ऐच्छिक आहे.
            </p>

            <p>
              प्रचारात्मक संदेशांसाठी संमती न
              दिल्यामुळे कार्यक्रमाच्या नोंदणीवर
              परिणाम होणार नाही.
            </p>

            <p>
              दिलेली संमती मागे घेण्यासाठी
              आयोजकांशी संपर्क साधता येईल.
            </p>

          </section>

          <section>

            <h2>05. माहितीची साठवण आणि सुरक्षा</h2>

            <p>
              नोंदणीची माहिती Supabase Database
              मध्ये साठवली जाते. अधिकृत व्यक्तींनाच
              आवश्यक माहिती उपलब्ध व्हावी यासाठी
              Authentication आणि Access Controls
              वापरले जातात.
            </p>

            <p>
              कोणतीही ऑनलाइन प्रणाली पूर्णपणे
              जोखीममुक्त असल्याची हमी देता येत नाही.
            </p>

          </section>

          <section>

            <h2>06. माहिती कोणाला उपलब्ध होऊ शकते?</h2>

            <p>
              कार्यक्रमाचे व्यवस्थापन करण्यासाठी
              Natraj Audio & Lights चे अधिकृत
              कर्मचारी, अधिकृत तांत्रिक सेवा पुरवठादार
              आणि संबंधित वेबसाइट व्यवस्थापक
              आवश्यकतेनुसार माहिती हाताळू शकतात.
            </p>

            <p>
              लागू कायदेशीर आवश्यकतांनुसार
              माहिती संबंधित प्राधिकरणांना
              उपलब्ध करून द्यावी लागू शकते.
            </p>

          </section>

          <section>

            <h2>07. Digital QR Pass</h2>

            <p>
              प्रत्येक नोंदणीकृत व्यक्तीस स्वतंत्र
              Digital QR Pass दिला जातो.
              आपला QR Pass आणि त्याची लिंक
              अनोळखी व्यक्तींना पाठवू नये.
            </p>

          </section>

          <section>

            <h2>08. माहिती दुरुस्ती आणि हटवणे</h2>

            <p>
              आपल्या वैयक्तिक माहितीची दुरुस्ती,
              माहिती हटवण्याची विनंती किंवा
              संमती मागे घेण्यासाठी आयोजकांशी
              संपर्क साधावा.
            </p>

            <p>
              माहिती आवश्यक कालावधीपुरती
              ठेवण्याचा उद्देश आहे. लागू कायदेशीर
              आणि कार्यक्रम व्यवस्थापनाच्या
              आवश्यकतांनुसार माहिती राखली जाऊ शकते.
            </p>

          </section>

          <section>

            <h2>09. Cookies आणि Tracking</h2>

            <p>
              वेबसाइटच्या आवश्यक कार्यांसाठी
              Authentication Cookies आणि
              तांत्रिक माहिती वापरली जाऊ शकते.
              सध्या Meta Pixel Advertising Tracking
              या वेबसाइटमध्ये जोडलेले नाही.
            </p>

          </section>

          <section>

            <h2>10. संपर्क</h2>

            <p>
              गोपनीयता धोरण किंवा आपल्या
              वैयक्तिक माहितीबाबत प्रश्न असल्यास
              आयोजकांशी संपर्क साधावा.
            </p>

            <div className="privacy-contact">

              <strong>Natraj Audio & Lights</strong>

              <a href="tel:+919890730060">
                <Phone size={18} />
                +91 98907 30060
              </a>

            </div>

          </section>

        </div>

        <footer className="privacy-footer">

          <Image
            src="/logos/sparkle-logo.png"
            alt="Sparkle Creative"
            width={130}
            height={65}
            unoptimized
          />

          <p>Designed & Developed by Sparkle Creative</p>

          <span>The Spark Behind Your Brand.</span>

        </footer>

      </div>

    </main>
  );
}