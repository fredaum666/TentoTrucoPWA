import styles from '../styles/ScoreDisplay.module.css';

export const ScoreDisplay = ({ scoreData }) => {
  return (
    <div className={styles.scoreContainer}>
      <div className={styles.textContainer}>
        <span className={styles.scoreText}>{scoreData.pointsA}</span>
      </div>
      <div className={styles.textContainer}>
        <span className={styles.scoreText}>{scoreData.pointsB}</span>
      </div>
    </div>
  );
};
