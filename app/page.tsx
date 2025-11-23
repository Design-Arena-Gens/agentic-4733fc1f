"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";

export default function Page() {
  return (
    <main className="main">
      <Hero />
      <Section id="intro-beat" time="0:20 ? 0:40" title="Intro Beat: The Site That Shames Time" align="right">
        Turkey ke barren plateau par khadi yeh stone circles? koi normal ruins nahi. Yeh duniya ki sabse purani sacred site hai. Pyramids se purani. Civilization se purani. History books ke ego se bhi purani.
      </Section>

      <Section id="ch1" time="0:40 ? 2:00" title="Chapter 1: The Discovery">
        1994. Ek shepherd apne bakron ke peeche bhaag raha tha. Uske pair ke neeche ek stone aise ubhra jaise dhadakta hua dil. Archaeologists aaye. Mitti hatti. Aur saamne aaya? megalithic pillars ka mandal. T?shaped monoliths. Unpar janwaron ke reliefo? fox, lion, vulture. Jaise kisi ne 12,000 saal pehle dhadakne wali kahani patthar par likh di ho.
      </Section>

      <Section id="ch2" time="2:00 ? 4:00" title="Chapter 2: The Impossible Blueprint" align="right">
        Koi city nahi, koi farming nahi? phir bhi architecture itna precise ki aaj ke tools ko sharm aa jaye. Orientation, geometry, ritual pathways. Yeh sirf stones nahi; yeh ek design language hai. Sawal yeh nahi ki kaun bana gaya. Sawal yeh hai? unhe kaun sikhane aaya?
      </Section>

      <Section id="ch3" time="4:00 ? 5:30" title="Chapter 3: The Ritual Engine">
        Yahan ka architecture behave karta hai jaise ek machine? emotions aur memory ko program karne ke liye. Heartbeat jaise cadence, shadow jaise choreography, aur silence jo amplify hota hai. Yeh mandir nahi? yeh ek vault hai. Aur vault kya rakhta hai? A language of myths.
      </Section>

      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="pillar" aria-hidden="true" />
      <div className="fog" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <div className="container hook">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="timecode">0:00 ? 0:20</div>
          <h1>G?bekli Tepe ? Woh Mandir Jo Itihas Ki Seedi Tod Deta Hai</h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
            Kya ho agar main tumhe bataun? ek aisi jagah duniya mein maujood hai jahan kaam insaanon ne nahi, kisi aur ne kiya tha? Ek aisa mandir? jo humari timeline ko thappad marke kehta hai? ?Tum sab galat ho.? Yeh hai G?bekli Tepe. Aur aaj? hum is vault ke andar woh file kholne wale hain? jise 12,000 saal se duniya ne chhupa kar rakha hai.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ opacity: 0.9 }}>
          ? {new Date().getFullYear()} The Vault Opens ? Crafted for Vercel
        </div>
      </div>
    </footer>
  );
}
