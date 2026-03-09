import { useEffect, useState, useRef } from 'react';
import { PointsButtons } from './PointsButtons';
import { PointsLabels } from './PointsLabels';
import { EndMatchModal } from './EndMatchModal';
import { PointsHistoryModal } from './PointsHistoryModal';
import { useSettingsContext } from '../context/SettingsContext';
import { generateEndScore } from '../misc/generateEndScoreData';
import { useNavigate } from 'react-router-dom';
import pages from '../constants/pages';
import { gameModes } from '../misc/gameModes';
import dbUtils from '../database/database';
import styles from '../styles/PointsBoard.module.css';

export const PointsBoard = ({
  setScoreData,
  score,
  showHistory,
  matchesData,
  setMatchesData
}) => {
  const navigate = useNavigate();

  const {
    currentTeamAName,
    currentTeamBName,
    currentGameMode,
    currentTeamAAvatar,
    currentTeamBAvatar
  } = useSettingsContext();

  const [modals, setModals] = useState({
    pointsHistory: false,
    endOfMatch: false
  });

  const [endScoreData, setEndScoreData] = useState([]);
  const [pointsHistory, setPointsHistory] = useState([]);
  const currentRoundRef = useRef(-1);

  if (!currentGameMode) return null;

  const MAX_POINTS = 12;
  const MAX_WINS = gameModes[currentGameMode].maxWins;
  const MAX_MATCHES = gameModes[currentGameMode].maxMatches;

  const getWinnerTeamName = () => {
    const hasAWon = score.pointsA === MAX_POINTS;
    const hasBWon = score.pointsB === MAX_POINTS;

    if (hasAWon || hasBWon) {
      return hasAWon ? currentTeamAName : currentTeamBName;
    }
  };

  const handleScoreChange = (team, points) => {
    if (team === currentTeamAName) {
      setScoreData((prevScoreData) => ({
        pointsA: points,
        pointsB: prevScoreData.pointsB
      }));
    }

    if (team === currentTeamBName) {
      setScoreData((prevScoreData) => ({
        pointsA: prevScoreData.pointsA,
        pointsB: points
      }));
    }
  };

  const updateScoreData = (winnerTeam) => {
    const winnerScore =
      score.pointsA > score.pointsB ? score.pointsA : score.pointsB;

    const loserScore =
      score.pointsA < score.pointsB ? score.pointsA : score.pointsB;

    const loserTeam =
      winnerTeam == currentTeamAName ? currentTeamBName : currentTeamAName;

    setEndScoreData((prevEndScoreData) => [
      ...prevEndScoreData,
      { [winnerTeam]: winnerScore, [loserTeam]: loserScore }
    ]);
  };

  useEffect(() => {
    const winnerTeam = getWinnerTeamName();

    if (winnerTeam) {
      setMatchesData((prevSetMatches) => ({
        winnerTeam: winnerTeam,
        matchesWonByA:
          winnerTeam === currentTeamAName
            ? prevSetMatches.matchesWonByA + 1
            : prevSetMatches.matchesWonByA,
        matchesWonByB:
          winnerTeam === currentTeamBName
            ? prevSetMatches.matchesWonByB + 1
            : prevSetMatches.matchesWonByB
      }));

      updateScoreData(winnerTeam);
    }
  }, [score]);

  useEffect(() => {
    setModals((prevModals) => ({
      ...prevModals,
      pointsHistory: showHistory.showPointsHistory
    }));
  }, [showHistory.showPointsHistory]);

  const isEndOfGame = () => {
    return (
      matchesData.matchesWonByA >= MAX_WINS ||
      matchesData.matchesWonByB >= MAX_WINS
    );
  };

  const handleEndOfGame = () => {
    const result = generateEndScore({
      endScoreData: endScoreData,
      teamAName: currentTeamAName,
      teamAAvatar: currentTeamAAvatar,
      teamBAvatar: currentTeamBAvatar
    });

    setModals((prevModals) => ({
      ...prevModals,
      endOfMatch: false
    }));

    dbUtils.storeNewRow(
      result,
      (insertedId) => {
        navigate(
          `${pages.END_GAME}?id=${insertedId}&origin=${encodeURIComponent(pages.SCOREBOARD)}`,
          { replace: true }
        );
      },
      (error) => {
        console.error('Error storing new row:', error);
      }
    );
  };

  useEffect(() => {
    if (getWinnerTeamName()) {
      if (isEndOfGame()) {
        handleEndOfGame();
      } else {
        setModals((prevModals) => ({
          ...prevModals,
          endOfMatch: true
        }));
      }
    }
  }, [score.pointsA, score.pointsB, matchesData]);

  const dismissAndRestart = () => {
    setPointsHistory(() => []);
    currentRoundRef.current = -1;

    setScoreData(() => ({ pointsA: 0, pointsB: 0 }));

    setModals((prevModals) => ({
      ...prevModals,
      endOfMatch: false
    }));
  };

  return (
    <div className={styles.container}>
      <div>
        <PointsButtons
          team={currentTeamAName}
          selectedIndex={score.pointsA}
          onScoreChange={handleScoreChange}
        />
      </div>
      <div>
        <PointsLabels />
      </div>
      <div>
        <PointsButtons
          team={currentTeamBName}
          selectedIndex={score.pointsB}
          onScoreChange={handleScoreChange}
        />
      </div>
      <PointsHistoryModal
        visible={{ modals, setModals }}
        score={score}
        setScoreData={setScoreData}
        historyButton={showHistory}
        pointsHistory={pointsHistory}
        setPointsHistory={setPointsHistory}
        currentRoundRef={currentRoundRef}
      />
      <EndMatchModal
        modals={modals}
        dismissModal={dismissAndRestart}
        winsA={matchesData.matchesWonByA}
        winsB={matchesData.matchesWonByB}
        max={MAX_MATCHES}
        getWinnerTeamName={getWinnerTeamName}
      />
    </div>
  );
};
