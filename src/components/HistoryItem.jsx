import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlOptions } from 'react-icons/sl';
import pages from '../constants/pages';
import styles from '../styles/HistoryItem.module.css';

export const HistoryItem = memo(
  ({ data }) => {
    const navigate = useNavigate();

    const renderTeam = (name, avatar) => {
      return (
        <div className={styles.teamsContainer}>
          <div className={styles.imageContainer}>
            <img src={avatar} alt={name} className={styles.image} />
          </div>
          <div className={styles.teamTextContainer}>
            <span className={styles.teamText}>{name}</span>
          </div>
        </div>
      );
    };

    const renderRounds = (roundData, index) => {
      return (
        <div
          key={index}
          className={roundData.isWinnerRound ? styles.roundWin : styles.roundLose}
        />
      );
    };

    const openEndGame = (id) => {
      navigate(`${pages.END_GAME}?id=${id}&origin=${encodeURIComponent(pages.HISTORY)}`);
    };

    return (
      <button onClick={() => openEndGame(data.id)} className={styles.container}>
        <div className={styles.card}>
          <div className={styles.headerContainer}>
            <div className={styles.timeTextContainer}>
              <span className={styles.timeText}>{data.id}</span>
              <span className={styles.timeText}>{data.time?.split(' ')[1]}</span>
              <span className={styles.timeText}>{data.time?.split(' ')[0]}</span>
            </div>
            <div className={styles.iconContainer}>
              <SlOptions size={18} color="gray" />
            </div>
          </div>
          <div className={styles.contentContainer}>
            {renderTeam(data.winnerTeam, data.winnerAvatar)}
            <div className={styles.middleContainer}>
              <div className={styles.scoreContainer}>
                <span className={styles.scoreText}>{data.winsWinner}</span>
                <span className={styles.scoreText}>x</span>
                <span className={styles.scoreText}>{data.winsLoser}</span>
              </div>
              <div className={styles.roundsContainer}>
                {data.scoreList.map((roundData, index) => renderRounds(roundData, index))}
              </div>
            </div>
            {renderTeam(data.loserTeam, data.loserAvatar)}
          </div>
        </div>
      </button>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.data.id === nextProps.data.id;
  }
);
