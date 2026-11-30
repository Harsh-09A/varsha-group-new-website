import React from "react";
import Image from "next/image";
import styles from "./FoundersMessage.module.css";

const FoundersMessage = () => {
  return (
    <section className={styles.wrap}>
      <div className={styles.content}>
        <div className={styles.inner}>
          <div className={styles.eyebrow}>Director’s Profile</div>
          <h2 className={styles.title}>Leading With Vision &amp; Integrity</h2>

          <p className={styles.text}>
            Mr. Bharat M. Choudhary is the Director of Varsha Group, a name
            synonymous with trust and excellence in the real estate sector. He
            holds a distinguished academic background with a Bachelor of Legal
            Science (B.L.S.) and Bachelor of Laws (LL.B.) from Mumbai
            University.
          </p>
          <p className={styles.text}>
            A visionary leader with over two decades of industry expertise, Mr.
            Choudhary plays a pivotal role in shaping the strategic direction of
            the Group. He oversees end-to-end sales operations, ensuring
            seamless execution across all ongoing and upcoming projects. His
            leadership spans across marketing, brand development, and client
            relations, where he prioritises transparency, efficiency, and
            innovation.
          </p>
          <p className={styles.text}>
            Renowned for his hands-on approach and forward-thinking mindset, he
            fosters a high-performance culture rooted in customer satisfaction
            and operational excellence. Mr. Bharat M. Choudhary continues to
            drive Varsha Group’s mission to deliver premium, value-driven
            developments while maintaining the highest standards of integrity
            and professionalism.
          </p>

          <img
            src="/innerpages/assets/img/about/Bharat-Choudhary-Signature.png"
            alt="Signature of Mr. Bharat M. Choudhary"
            className={styles.signature}
            loading="lazy"
          />
          <p className={styles.name}>Mr. Bharat M. Choudhary</p>
          <p className={styles.role}>Director</p>
        </div>
      </div>

      <div className={styles.photo}>
        <Image
          src="/innerpages/assets/img/about/Bharat-Varsha-Group.png"
          alt="Mr. Bharat M. Choudhary, Director of Varsha Group"
          fill
          sizes="(max-width: 991px) 100vw, 42vw"
        />
      </div>
    </section>
  );
};

export default FoundersMessage;
