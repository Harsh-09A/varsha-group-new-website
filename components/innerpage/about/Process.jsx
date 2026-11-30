import React from "react";
import Link from "next/link";
import {
  PiBinocularsThin,
  PiTargetThin,
  PiDiamondThin,
  PiHandshakeThin,
  PiEyeThin,
  PiShieldCheckThin,
  PiMedalThin,
  PiArrowRightBold,
} from "react-icons/pi";
import styles from "./Process.module.css";

const PILLARS = [
  {
    num: "01",
    kicker: "Where we're headed",
    title: "Our Vision",
    Icon: PiBinocularsThin,
    text: "Our vision is to redefine the real estate industry by creating innovative, sustainable, and value-driven structures that enrich lives and communities. We aspire to be the preferred choice for our customers, known for our exceptional quality, customer-centric approach, and unwavering commitment to delivering projects on time. With a focus on continuous improvement and embracing cutting-edge technologies, we aim to set new benchmarks in the industry and build a legacy of excellence that inspires trust and admiration.",
  },
  {
    num: "02",
    kicker: "What we do every day",
    title: "Our Mission",
    Icon: PiTargetThin,
    text: "Our mission is to surpass the expectations of our homebuyers and investors by consistently delivering the highest quality services and lifestyle. We are committed to upholding our core values of trust, transparency, reliability, and timeliness in every endeavour we undertake. By staying ahead of market trends, we aim to proactively incorporate innovative features, amenities, and solutions in each of our projects. With a customer-centric approach, we strive to create homes that not only meet but exceed the evolving needs and aspirations of our valued customers.",
  },
  {
    num: "03",
    kicker: "What we stand for",
    title: "Our Values",
    Icon: PiDiamondThin,
    text: "Our values are rooted in trust, transparency, reliability, and excellence. We are committed to delivering quality developments on time while maintaining the highest standards of integrity and customer satisfaction. By embracing innovation and understanding the evolving needs of our customers, we strive to create exceptional living spaces that inspire confidence and enhance lifestyles.",
  },
];

const CORE_VALUES = [
  { name: "Trust", Icon: PiHandshakeThin },
  { name: "Transparency", Icon: PiEyeThin },
  { name: "Reliability", Icon: PiShieldCheckThin },
  { name: "Excellence", Icon: PiMedalThin },
];

function Process() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <div className={styles.eyebrow}>What Drives Us</div>
          <h2 className={styles.title}>
            Our<em>Philosophy</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {PILLARS.map(({ num, kicker, title, Icon, text }) => (
            <article key={title} className={styles.card}>
              <span className={styles.num} aria-hidden="true">
                {num}
              </span>
              <div className={styles.iconWrap}>
                <Icon aria-hidden="true" />
              </div>
              <div className={styles.kicker}>{kicker}</div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <div className={styles.rule} />
              <p className={styles.text}>{text}</p>
            </article>
          ))}
        </div>

        <div className={styles.values}>
          {CORE_VALUES.map(({ name, Icon }) => (
            <div key={name} className={styles.value}>
              <Icon aria-hidden="true" />
              <span className={styles.valueName}>{name}</span>
            </div>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <Link href="/contact" className={styles.cta}>
            Connect With Us <PiArrowRightBold aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Process;
