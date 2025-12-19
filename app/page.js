'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentVerse, setCurrentVerse] = useState(0);

  const verses = [
    "Old MacDonald had a farm, E-I-E-I-O!",
    "And on that farm he had a cow, E-I-E-I-O!",
    "With a moo-moo here and a moo-moo there",
    "Here a moo, there a moo, everywhere a moo-moo!",
    "Old MacDonald had a farm, E-I-E-I-O!"
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentVerse((prev) => (prev + 1) % verses.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, verses.length]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      setCurrentVerse(0);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.sky}>
        <div className={styles.sun}></div>
        <div className={styles.cloud} style={{ left: '10%', top: '15%' }}></div>
        <div className={styles.cloud} style={{ left: '70%', top: '10%' }}></div>
      </div>

      <div className={styles.ground}>
        <div className={styles.barn}></div>
        <div className={styles.fence}></div>
      </div>

      <div className={styles.animalStage}>
        <div className={`${styles.animal} ${styles.cow} ${isPlaying ? styles.dancing : ''}`}>
          <div className={styles.cowBody}>
            <div className={styles.cowHead}>
              <div className={styles.cowEar}></div>
              <div className={styles.cowEar} style={{ right: '5px' }}></div>
              <div className={styles.cowEyes}>
                <div className={styles.eye}></div>
                <div className={styles.eye}></div>
              </div>
              <div className={styles.cowNose}></div>
              <div className={styles.cowHorn}></div>
              <div className={styles.cowHorn} style={{ right: '10px' }}></div>
            </div>
            <div className={styles.cowSpots}></div>
            <div className={styles.cowLegs}>
              <div className={styles.leg}></div>
              <div className={styles.leg}></div>
            </div>
          </div>
        </div>

        <div className={`${styles.animal} ${styles.duck} ${isPlaying ? styles.bouncing : ''}`}>
          <div className={styles.duckBody}>
            <div className={styles.duckHead}>
              <div className={styles.duckBeak}></div>
              <div className={styles.duckEye}></div>
            </div>
            <div className={styles.duckWing}></div>
            <div className={styles.duckFeet}>
              <div className={styles.foot}></div>
              <div className={styles.foot}></div>
            </div>
          </div>
        </div>

        <div className={`${styles.animal} ${styles.bunny} ${isPlaying ? styles.hopping : ''}`}>
          <div className={styles.bunnyBody}>
            <div className={styles.bunnyHead}>
              <div className={styles.bunnyEar}></div>
              <div className={styles.bunnyEar} style={{ left: '25px' }}></div>
              <div className={styles.bunnyFace}>
                <div className={styles.bunnyEye}></div>
                <div className={styles.bunnyEye}></div>
                <div className={styles.bunnyNose}></div>
              </div>
            </div>
            <div className={styles.bunnyLegs}>
              <div className={styles.bunnyLeg}></div>
              <div className={styles.bunnyLeg}></div>
            </div>
          </div>
        </div>

        <div className={`${styles.animal} ${styles.cat} ${isPlaying ? styles.wiggling : ''}`}>
          <div className={styles.catBody}>
            <div className={styles.catHead}>
              <div className={styles.catEar}></div>
              <div className={styles.catEar} style={{ right: '8px' }}></div>
              <div className={styles.catFace}>
                <div className={styles.catEye}></div>
                <div className={styles.catEye}></div>
                <div className={styles.catNose}></div>
                <div className={styles.catWhiskers}></div>
              </div>
            </div>
            <div className={styles.catTail}></div>
            <div className={styles.catLegs}>
              <div className={styles.catLeg}></div>
              <div className={styles.catLeg}></div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.lyricsBox}>
        <p className={styles.lyrics}>{verses[currentVerse]}</p>
      </div>

      <button className={styles.playButton} onClick={togglePlay}>
        {isPlaying ? '⏸ Pause' : '▶ Play Song'}
      </button>

      <div className={styles.musicNotes}>
        {isPlaying && (
          <>
            <span className={styles.note} style={{ left: '15%', animationDelay: '0s' }}>♪</span>
            <span className={styles.note} style={{ left: '35%', animationDelay: '0.5s' }}>♫</span>
            <span className={styles.note} style={{ left: '55%', animationDelay: '1s' }}>♪</span>
            <span className={styles.note} style={{ left: '75%', animationDelay: '1.5s' }}>♫</span>
            <span className={styles.note} style={{ left: '85%', animationDelay: '2s' }}>♪</span>
          </>
        )}
      </div>
    </div>
  );
}
