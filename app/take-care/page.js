import { Heart, Sparkles, Map, Gamepad2, ArrowUpRight, Apple, Mail } from "lucide-react";
import { PageShell } from "../components/SiteChrome.js";
import s from "./take-care.module.css";

const store = "https://apps.apple.com/us/app/id6747323386";
const title = "Baitjet's Take Care | Virtual Pet Game";
const description = "Adopt a virtual pet, build a daily care routine and discover a cozy little world. Available for iPhone and iPad.";
export const metadata = {
  title, description, alternates: { canonical: "/take-care" },
  openGraph: { title, description, url: "/take-care", type: "website", images: [{ url: "/assets/take-care/village.jpg", alt: "Illustrated village from Take Care" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/take-care/village.jpg"] },
};

const features = [
  { icon: Heart, title: "Make a little friend", text: "Adopt a companion, give it a name and make caring for it part of your day." },
  { icon: Sparkles, title: "Make it yours", text: "Discover a growing collection of companions and customize your pet as you play." },
  { icon: Map, title: "Explore a cozy world", text: "Explore the illustrated Pet City map." },
  { icon: Gamepad2, title: "Play at your pace", text: "Play Peach Pop and complete daily care goals to earn rewards." },
];

export default function TakeCarePage() {
  return (
    <PageShell>
      <div className={s.page}>
        <section className={s.hero} aria-labelledby="take-care-heading">
          <div className={s.copy}>
            <p className={s.kicker}>SANTOS AUTOMATION PRESENTS</p>
            <h1 id="take-care-heading">Take <em>Care.</em></h1>
            <p className={s.tagline}>A little friend. A little joy. Every day.</p>
            <p className={s.intro}>A cozy virtual pet game about the small moments that make a friendship grow. Adopt, nurture and spend time with a companion of your own.</p>
            <div className={s.actions}>
              <a className={s.primary} href={store}><Apple size={23} aria-hidden="true"/><span><small>Available on the</small>App Store</span><ArrowUpRight size={18} aria-hidden="true"/></a>
              <a className={s.secondary} href="#whats-next">Explore the game</a>
            </div>
            <p className={s.platform}>iPhone &amp; iPad · Android release planned</p>
          </div>
          <figure className={s.art}>
            <img src="/assets/take-care/village.jpg" alt="An illustrated village with winding paths, cottages and greenery" width="1536" height="1024" fetchPriority="high"/>
            <figcaption>Pet City in Take Care</figcaption>
          </figure>
        </section>
        <section className={s.features} aria-label="Discover Take Care">
          {features.map(({icon: Icon,title,text}) => <article key={title}><Icon size={25} aria-hidden="true"/><h2>{title}</h2><p>{text}</p></article>)}
        </section>
        <section className={s.next} id="whats-next">
          <div>
            <p className={s.kicker}>ON IPHONE AND IPAD</p>
            <h2>More friends.<br/>More little adventures.</h2>
            <p>Play Peach Pop, explore Pet City and care for your companion each day.</p>
            <p>Take Care saves your progress on your device. No account is required. <a href="/privacy-policy#take-care"><u>Read the Take Care privacy policy</u></a>.</p>
            <span className={s.coming}>Google Play · Coming later</span>
          </div>
          <figure className={s.collection}>
            <img src="/assets/take-care/companions.webp" alt="Collection of illustrated companion animals, including cats, dogs and fantasy pets" width="1402" height="1120" loading="lazy"/>
            <figcaption>Companion collection</figcaption>
          </figure>
        </section>
        <section className={s.support} aria-labelledby="support-heading">
          <div><h2 id="support-heading">Ready to meet your new friend?</h2><p>Visit the App Store for the current version, or contact us with questions about the game.</p></div>
          <div className={s.actions}><a className={s.primary} href={store}>View on App Store <ArrowUpRight size={18} aria-hidden="true"/></a><a className={s.secondary} href="mailto:info@santosautomation.com?subject=Take%20Care%20support"><Mail size={18} aria-hidden="true"/> Game support</a></div>
        </section>
      </div>
    </PageShell>
  );
}
