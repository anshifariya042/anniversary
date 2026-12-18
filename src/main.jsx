import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const CONFIG = {
  yourName: "Your Name",
  partnerName: "Your Favourite Person",
  anniversary: "Our 5th Love Anniversary",
  startDate: "2021-12-26", // Change this to your real anniversary date (YYYY-MM-DD)
  photos: [
    { year: "2021", src: "/photos/memory-1.webp", caption: "The beginning of our beautiful story." },
    { year: "", src: "", caption: "" }, // Intentionally blank memory slot
    { year: "2023", src: "/photos/memory-3.webp", caption: "A little moment, a forever memory." },
    { year: "2024", src: "/photos/memory-4.jpeg", caption: "Every moment with you feels special." },
    { year: "2025", src: "/photos/memory-5.webp", caption: "My favourite place is beside you." },
    { year: "2026", src: "/photos/memory-6.webp", caption: "Still making our favourite memories." }
  ],
  letter: `To My Favourite Person, My Love ❤️

Hey, my man!

Thank you for coming into my life and making it more beautiful than I ever imagined. Sometimes, the most unexpected things turn out to be the most precious blessings, and you are one of them. Your unexpected gifts, little surprises, and the love you show me mean more than words could ever explain.

Every day that passes, I find myself loving you a little more than I did yesterday. I never knew someone could become this special to me, someone whose happiness means so much, whose presence makes everything feel better, and whose love feels like home.

You have become such an important part of my life. I don't just want you in my happy moments; I want you beside me through every little challenge, every dream, every silly argument, and every beautiful chapter yet to come.

If I could choose again, I would still choose you, over and over, in every lifetime. I can't imagine my life without you, and I never want to stop creating beautiful memories with you.

Thank you for being my person, my happiness, my unexpected blessing, and my favourite reason to smile.

Happy 5th Love Anniversary, my love! ❤️

Here's to our story, our endless memories, and a lifetime of loving each other.

Forever yours. ❤️`
};

function daysTogether() {
  const start = new Date(`${CONFIG.startDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  return Math.max(0, Math.floor((new Date() - start) / 86400000));
}

function App() {
  const [stage, setStage] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [secret, setSecret] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const items = Array.from({ length: 18 }, (_, i) => ({
      id: i, left: `${(i * 37) % 100}%`, delay: `${(i % 7) * -1.7}s`,
      duration: `${9 + (i % 6)}s`, size: `${12 + (i % 4) * 6}px`
    }));
    setHearts(items);
  }, []);

  const next = () => {
    setStage((s) => Math.min(s + 1, 4));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => {
    setStage((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main>
      <div className="ambient" aria-hidden="true">
        {hearts.map((h) => <span key={h.id} style={{ left: h.left, animationDelay: h.delay, animationDuration: h.duration, fontSize: h.size }}>♥</span>)}
      </div>
      <button className="music" onClick={() => setMusicOn(!musicOn)} aria-label="Toggle music">
        {musicOn ? "♫ Music on" : "♫ Music"}
      </button>
      {musicOn && <div className="music-note">Add your song in public/music.mp3 and connect it in src/main.jsx.</div>}

      {stage === 0 && <section className="screen hero">
        <div className="eyebrow">A LITTLE SOMETHING FOR YOU</div>
        <div className="envelope" aria-hidden="true"><div className="envelope-heart">♥</div></div>
        <p className="script">To my favourite person,</p>
        <h1>I made you<br /><em>something special.</em></h1>
        <p className="muted">A little journey through us, our memories, and everything I feel.</p>
        <button className="primary" onClick={next}>Open my heart <span>♡</span></button>
        <p className="tiny">P.S. This is just for you.</p>
      </section>}

      {stage === 1 && <section className="screen reveal">
        <div className="sparkle">✧　♡　✧</div>
        <p className="eyebrow">TO THE ONE WHO HAS MY HEART</p>
        <h1 className="anniversary">HAPPY <span>5TH</span><br />LOVE ANNIVERSARY!</h1>
        <p className="script">Five years, countless memories, one forever.</p>
        <div className="big-heart">♥</div>
        <p className="muted">Every love story is beautiful, but ours will always be my favourite.</p>
        <button className="primary" onClick={next}>Take me to our memories →</button>
      </section>}

      {stage === 2 && <section className="screen memories">
        <p className="eyebrow">LITTLE MOMENTS, BIG FEELINGS</p>
        <h2>Our little <em>world.</em></h2>
        <p className="muted">Every picture holds a piece of my heart. Tap a photo to see it bigger.</p>
        <div className="gallery">
          {CONFIG.photos.map((photo, i) => (
            <figure className={`polaroid p${i % 6} ${!photo.src ? "empty-memory" : ""}`} key={`${photo.year || "blank"}-${i}`}>
              {photo.src ? <>
                <div className="memory-year">{photo.year}</div>
                <button className="photo-button" onClick={(e) => e.currentTarget.parentElement.classList.toggle("zoomed")} aria-label={`Enlarge ${photo.year} memory`}>
                  <img src={photo.src} alt={`Our ${photo.year} memory`} />
                </button>
                <figcaption>{photo.caption}</figcaption>
              </> : <div className="empty-photo" aria-label="Intentionally blank memory slot" />}
            </figure>
          ))}
        </div>
        <button className="primary" onClick={next}>There's something I want to tell you →</button>
      </section>}

      {stage === 3 && <section className="screen letter-screen">
        <p className="eyebrow">A LETTER FROM MY HEART</p>
        <h2>Some words, <em>just for you.</em></h2>
        <div className={`letter ${letterOpen ? "opened" : ""}`}>
          <div className="letter-seal">♥</div>
          {letterOpen ? <p className="letter-text">{CONFIG.letter}</p> : <>
            <p className="script">A little letter is waiting inside...</p>
            <button className="primary" onClick={() => setLetterOpen(true)}>Read my letter ♡</button>
          </>}
        </div>
        <button className="text-button" onClick={next}>One more thing →</button>
      </section>}

      {stage === 4 && <section className="screen finale">
        <div className="final-flower">❀</div>
        <p className="eyebrow">AND MY FAVOURITE CHAPTER IS...</p>
        <h1>Still <em>us.</em></h1>
        <p className="script">No matter how many years pass, I hope we never stop finding magic in the little things.</p>
        <div className="counter"><strong>{daysTogether() ?? "∞"}</strong><span>days of our story so far</span></div>
        <button className="primary" onClick={() => setSecret(!secret)}>{secret ? "You already have my heart ♥" : "One last secret..."}</button>
        {secret && <div className="secret-message">If I had to live this life all over again, I'd look for you in every lifetime. I love you, today and always. ❤️</div>}
        <p className="signature">Made with all my love,<br /><strong>{CONFIG.yourName}</strong></p>
        <button className="text-button" onClick={() => { setStage(0); setLetterOpen(false); setSecret(false); }}>Replay our little story ↺</button>
      </section>}
      {stage > 0 && <button className="back" onClick={back}>← Back</button>}
      <footer>made with ♡, just for you</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);