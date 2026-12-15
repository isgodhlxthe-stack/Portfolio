"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function IntroPage() {
  const router = useRouter();
  const [isLeaving, setIsLeaving] = useState(false);

  function enterDashboard(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setIsLeaving(true);
    window.setTimeout(() => router.push("/dashboard"), 680);
  }

  return (
    <main className={`intro-page${isLeaving ? " is-leaving" : ""}`}>
      <Link className="intro-back" href="/">กลับหน้าแรก</Link>
      <section className="intro-content">
        <p className="intro-kicker">01 / Introduction</p>
        <h1>Thanayud<br /><em>in brief.</em></h1>
        <p className="intro-copy">ยินดีต้อนรับเข้าสู่ portfolio ของ Thanayud พื้นที่สำหรับรวบรวมตัวตน ความสนใจ และผลงานที่กำลังสร้างสรรค์</p>
        <a className="intro-button dashboard-button" href="/dashboard" onClick={enterDashboard}>เข้าสู่ Dashboard <span>↗</span></a>
        <div className="portrait-frame" aria-label="พื้นที่สำหรับใส่รูปภาพของคุณ">
          <div className="portrait-placeholder">
            <Image alt="Thanayud portrait" className="portrait-image" fill priority sizes="(max-width: 700px) 76vw, 26vw" src="/image/my%20photo.webp" />
          </div>
        </div>
      </section>
    </main>
  );
}
