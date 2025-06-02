import React from 'react';
import styles from '../styles/Hero.module.css';
import Image from 'next/image';
import heroDelivery from '../assets/herodelivery.png';

const Hero = () => {
  return (
    <div className={styles.hero}>
      <Image
        src={heroDelivery}
        alt="Hero background"
        layout="fill"
        objectFit="cover"
        className={styles.bgImage}
      />
      <div className={styles.heroContent}>
        <h1>REAL TIME SUPPLY CHAIN</h1>
        <p>Shop Smarter</p>
        <button className={styles.button}>Start Shopping</button>
      </div>
    </div>
  );
};

export default Hero;
