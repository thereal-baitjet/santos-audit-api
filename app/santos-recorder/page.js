import { AudioLines, FileVideo, Mail, Monitor, ShieldCheck } from "lucide-react";
import { PageShell } from "../components/SiteChrome.js";
import s from "./recorder.module.css";

const title = "Santos Recorder for Mac | Santos Automation";
const description = "A Mac screen recorder for narrated bug reports and walkthroughs. Save an MP4 on your Mac. Request early access by email.";
const url = "/santos-recorder";
export const metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
  twitter: { card: "summary", title, description },
};

const message = encodeURIComponent(
  "Hi Santos,\n\nPlease let me know when I can try Santos Recorder for Mac.\n\nI would use it for: ",
);
const email = "mailto:info@santosautomation.com?subject=Santos%20Recorder%20early%20access&body=" + message;

function ClipIllustration() {
  return (
    <div className={s.stage} aria-hidden="true">
      <div className={s.window}>
        <div className={s.bar}>
          <span className={s.lights}><i /><i /><i /></span>
          <span>Bug report.mp4</span>
          <FileVideo size={17} />
        </div>
        <div className={s.canvas}>
          <div className={s.brackets}>
            <span className={s.dot} />
          </div>
        </div>
        <div className={s.wave}>
          <AudioLines size={19} />
          <svg viewBox="0 0 300 40" preserveAspectRatio="none" focusable="false">
            {Array.from({length: 75}, (_, i) => {
              const h = 1 + 17 * Math.abs(Math.sin(i * 0.175) * Math.cos(i * 1.31));
              return <line key={i} x1={2 + i * 4} x2={2 + i * 4} y1={20 - h} y2={20 + h} />;
            })}
          </svg>
          <span>00:42</span>
        </div>
      </div>
    </div>
  );
}

export default function RecorderPage() {
  return (
    <PageShell>
      <div className={s.hero}>
        <div>
          <p className={s.kicker}><span /> In development for Mac</p>
          <h1 className={s.name}>Santos<br /><span>Recorder</span></h1>
          <p className={s.lead}>
            Show the bug and talk through it. Save a single MP4 on your Mac, ready to attach to a ticket.
          </p>
          <div className={s.action}>
            <a className="s-button s-button-gold" href={email}>
              <Mail size={17} aria-hidden="true" /> Request early access
            </a>
            <a className={s.link} href="/santos-recorder/privacy">App privacy</a>
          </div>
          <p className={s.price}>Planned price <strong>$19 once</strong> · No payment today</p>
        </div>
        <ClipIllustration />
      </div>
      <section className={s.features} aria-label="Planned features">
        <div>
          <Monitor aria-hidden="true" />
          <h2>Show the steps</h2>
          <p>Record your main display as you reproduce a bug or walk a client through a fix.</p>
        </div>
        <div>
          <AudioLines aria-hidden="true" />
          <h2>Choose the sound</h2>
          <p>Include your microphone, audio from your Mac, both, or neither.</p>
        </div>
        <div>
          <ShieldCheck aria-hidden="true" />
          <h2>Keep the file local</h2>
          <p>Choose where to save the MP4. You decide whether to share it and who gets a copy.</p>
        </div>
      </section>
      <section className={s.note}>
        <h2>Early access</h2>
        <p>
          We’re testing the first version on macOS 15 and later. Downloads and purchases aren’t available yet.
          The button opens your email app. You can also write to{" "}
          <a href={email}>info@santosautomation.com</a> to request an invitation.
        </p>
      </section>
    </PageShell>
  );
}
