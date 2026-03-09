import styles from '../styles/PointsLabel.module.css';

export const PointsLabels = () => {
  const pointsList = Array.from({ length: 13 })
    .fill(0)
    .map((_, idx) => idx)
    .reverse();

  return pointsList.map((el) => (
    <div key={el} className={styles.container}>
      <div className={styles.line} />
      <span className={styles.label}>{el}</span>
      <div className={styles.line} />
    </div>
  ));
};
