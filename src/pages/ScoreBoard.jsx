import { useState, useEffect, useRef } from 'react';
import { useBlocker } from 'react-router-dom';
import toast from 'react-hot-toast';
import pages from '../constants/pages';
import { ScoreDisplay } from '../components/ScoreDisplay';
import { TeamNamesDisplay } from '../components/TeamNamesDisplay';
import { PointsBoard } from '../components/PointsBoard';
import { BoardOptionsModal } from '../components/BoardOptionsModal';
import { FloatingActionButton } from '../components/FloatingActionButton';
import { useSettingsContext } from '../context/SettingsContext';
import styles from '../styles/ScoreBoard.module.css';

export default function ScoreBoard() {
  const { currentTeamAName, currentTeamBName, preventSleep } =
    useSettingsContext();

  const [scoreData, setScoreData] = useState({ pointsA: 0, pointsB: 0 });
  const [modal, setModal] = useState(false);
  const [showPointsHistory, setShowPointsHistory] = useState(false);
  const [matchesData, setMatchesData] = useState({
    winnerTeam: '',
    matchesWonByA: 0,
    matchesWonByB: 0
  });

  const noSleepRef = useRef(null);

  // Wake lock to keep screen on
  useEffect(() => {
    if (!preventSleep) return;

    const enableWakeLock = async () => {
      try {
        if ('wakeLock' in navigator) {
          noSleepRef.current = await navigator.wakeLock.request('screen');
        }
      } catch (e) {
        // Wake lock not supported or denied
      }
    };

    const handleClick = () => {
      enableWakeLock();
      document.removeEventListener('click', handleClick);
    };

    document.addEventListener('click', handleClick, { once: true });

    return () => {
      document.removeEventListener('click', handleClick);
      if (noSleepRef.current) {
        noSleepRef.current.release();
        noSleepRef.current = null;
      }
    };
  }, [preventSleep]);

  const handleClickFloatingAction = () => {
    setModal(true);
  };

  const handleClickHistory = () => {
    setModal(false);
    setShowPointsHistory(true);
  };

  // Block navigation away from scoreboard, but allow going to EndGame or Home (game ended)
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    const allowed = [pages.END_GAME, pages.HOME];
    return (
      currentLocation.pathname !== nextLocation.pathname &&
      !allowed.includes(nextLocation.pathname)
    );
  });

  useEffect(() => {
    if (blocker.state === 'blocked') {
      toast('Selecione Encerrar jogo e confirme');
      handleClickFloatingAction();
      blocker.reset();
    }
  }, [blocker.state]);

  return (
    <div className={styles.container}>
      <ScoreDisplay scoreData={scoreData} />
      <TeamNamesDisplay
        teamA={currentTeamAName}
        teamB={currentTeamBName}
        aWins={matchesData.matchesWonByA}
        bWins={matchesData.matchesWonByB}
      />
      <PointsBoard
        setScoreData={setScoreData}
        score={scoreData}
        showHistory={{ showPointsHistory, setShowPointsHistory }}
        matchesData={matchesData}
        setMatchesData={setMatchesData}
      />
      <FloatingActionButton
        handleClickFloatingAction={handleClickFloatingAction}
      />
      <BoardOptionsModal
        visible={modal}
        setModal={setModal}
        handleClickHistory={handleClickHistory}
      />
    </div>
  );
}
