"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [isLeaving, setIsLeaving] = useState(false);

  function enterIntro(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setIsLeaving(true);
    window.setTimeout(() => {
      router.push("/intro");
    }, 680);
  }

  return (
    <main className={`welcome-page${isLeaving ? " is-leaving" : ""}`}>
      <section className="welcome-hero" id="top">
        <div className="motion-background" aria-hidden="true">
          <div className="motion-glow motion-glow-one" />
          <div className="motion-glow motion-glow-two" />
          <div className="motion-orbit motion-orbit-one" />
          <div className="motion-orbit motion-orbit-two" />
          <div className="motion-core" />
        </div>
        <h1 className="welcome-highlight"><span>WELCOME TO MY</span><em>PORTFOLIO</em></h1>
        <p className="welcome-byline">BY.<strong>Thanayud</strong></p>
        <a className="intro-button" href="/intro" onClick={enterIntro}>เข้าสู่การแนะนำตัว <span>↗</span></a>
      </section>
    </main>
  );
}
