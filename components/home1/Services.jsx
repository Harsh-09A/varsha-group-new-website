import React from "react";
import Link from "next/link";
import {
  PiHandshakeThin,
  PiClockCountdownThin,
  PiSealCheckThin,
  PiLightbulbThin,
} from "react-icons/pi";
import styles from "./Services.module.css";

const STRENGTHS = [
  {
    Icon: PiHandshakeThin,
    title: "Professionalism",
    text: "Our conduct, behavior and attitude is targeting towards achieving great professionalism in the work.",
  },
  {
    Icon: PiClockCountdownThin,
    title: "Timely Delivery",
    text: "The timeframes - both projected and real defines and sets help us deliver our every project, on time.",
  },
  {
    Icon: PiSealCheckThin,
    title: "Excellent Quality",
    text: "With care, precision and quality that we have built every home, carries our legacy.",
  },
  {
    Icon: PiLightbulbThin,
    title: "Transparency & Innovation",
    text: "Transparency and innovation drives our team’s performance, create accountability and better communication and delivers what was promised.",
  },
];

function Services() {
  return (
    <section className={styles.wrap}>
      <div className={styles.left}>
        <div className={styles.leftInner}>
          <div className={styles.eyebrow}>Strengths</div>
          <h2 className={styles.title}>
            Why Choose
            <br />
            Varsha Group?
          </h2>
          <p className={styles.lead}>
            Some promises are easy to make. Ours are easy to prove.
          </p>
          <p className={styles.lead}>
            Because over the years, what we’ve built isn’t just homes—it’s a
            reputation grounded in clarity, commitment, and craftsmanship.
          </p>
          <Link href="/contact" className={styles.cta}>
            Connect With Us
          </Link>
        </div>
      </div>

      <div className={styles.right}>
        <ul className={styles.list}>
          {STRENGTHS.map(({ Icon, title, text }) => (
            <li key={title} className={styles.item}>
              <span className={styles.icon}>
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h3 className={styles.itemTitle}>{title}</h3>
                <p className={styles.itemText}>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
