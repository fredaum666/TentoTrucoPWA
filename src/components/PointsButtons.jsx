import toast from 'react-hot-toast';
import styles from '../styles/PointsButtons.module.css';

export const PointsButtons = ({ team, selectedIndex, onScoreChange }) => {
  const pointsList = Array.from({ length: 13 })
    .fill(0)
    .map((_, idx) => idx)
    .reverse();

  const getButtonStyle = (index) => {
    if (index === selectedIndex) {
      return styles.buttonSelected;
    } else if (!isInNextPoints(index)) {
      return styles.buttonPastPoint;
    } else if (isInNextPoints(index) && isValidPoint(index)) {
      return styles.buttonValidPoint;
    } else if (isInNextPoints && !isValidPoint(index)) {
      return styles.buttonInvalidPoint;
    }
  };

  const vibrate = (ms) => {
    if ('vibrate' in navigator) {
      navigator.vibrate(ms);
    }
  };

  const handlePress = (el) => {
    if (!isInNextPoints(el)) {
      vibrate(100);
      toast('Use Rodadas para desfazer jogadas');
    } else if (!isValidPoint(el)) {
      vibrate(50);
      toast('Pega ladrão! Esse valor não vale.');
    } else {
      vibrate(20);
      onScoreChange(team, el);
    }
  };

  const isValidPoint = (index) => {
    return (
      (index - selectedIndex) % 3 === 0 ||
      index === selectedIndex + 1 ||
      index === 12
    );
  };

  const isInNextPoints = (index) => {
    return index > selectedIndex;
  };

  return pointsList.map((el) => (
    <div key={`${team}-${el}`} className={styles.buttonContainer}>
      <button
        className={`${styles.button} ${getButtonStyle(el)}`}
        onClick={() => handlePress(el)}
      />
    </div>
  ));
};
