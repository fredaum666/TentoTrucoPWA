import { useSettingsContext } from '../context/SettingsContext';
import { gameModes } from '../misc/gameModes';
import styles from '../styles/TeamNamesDisplay.module.css';

export const TeamNamesDisplay = ({ teamA, teamB, aWins, bWins }) => {
  const { currentGameMode } = useSettingsContext();
  const aWinMarker = Array.from(
    { length: aWins },
    (_, index) => `$aWin-${index}`
  );
  const bWinMarker = Array.from(
    { length: bWins },
    (_, index) => `$bWin-${index}`
  );

  const aClearNum = gameModes[currentGameMode].maxWins - aWins;
  const bClearNum = gameModes[currentGameMode].maxWins - bWins;
  const aClearMarker = Array.from(
    { length: aClearNum },
    (_, index) => `$aClear-${index}`
  );
  const bClearMarker = Array.from(
    { length: bClearNum },
    (_, index) => `$bClear-${index}`
  );

  return (
    <div className={styles.container}>
      <div className={styles.textContainer}>
        <span className={styles.teamsText}>{teamA}</span>
        <div className={styles.markerContainer}>
          {aWinMarker.map((index) => (
            <div className={`${styles.marker} ${styles.winMarker}`} key={index} />
          ))}
          {aClearMarker.map((index) => (
            <div className={`${styles.marker} ${styles.clearMarker}`} key={index} />
          ))}
        </div>
      </div>
      <div className={styles.textContainer}>
        <span className={styles.teamsText}>{teamB}</span>
        <div className={styles.markerContainer}>
          {bWinMarker.map((index) => (
            <div className={`${styles.marker} ${styles.winMarker}`} key={index} />
          ))}
          {bClearMarker.map((index) => (
            <div className={`${styles.marker} ${styles.clearMarker}`} key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};
