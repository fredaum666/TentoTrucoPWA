import { useEffect, useRef, useState } from 'react';
import { useSettingsContext } from '../context/SettingsContext';
import styles from '../styles/PointsHistoryModal.module.css';

export const PointsHistoryModal = ({
  visible,
  score,
  setScoreData,
  historyButton,
  pointsHistory,
  setPointsHistory,
  currentRoundRef
}) => {
  const btnTextUndo = 'Desfazer última';
  const btnTextConfirm = 'Confirma?';

  const { currentTeamAName, currentTeamBName } = useSettingsContext();
  const isUndoRef = useRef(false);
  const [confirm, setConfirm] = useState(false);
  const [btnText, setBtnText] = useState(btnTextUndo);

  const undoLastPoint = () => {
    if (pointsHistory[0].round === 0) {
      return;
    }

    if (!confirm) {
      setConfirm(true);
      setBtnText(btnTextConfirm);
      return;
    }

    let pointsHistoryArr = pointsHistory;
    pointsHistoryArr.shift();

    const ptsA = pointsHistoryArr[0].teamA;
    const ptsB = pointsHistoryArr[0].teamB;

    setPointsHistory(() => pointsHistoryArr);
    currentRoundRef.current -= 1;
    isUndoRef.current = true;

    setScoreData(() => ({
      pointsA: ptsA,
      pointsB: ptsB
    }));

    setConfirm(false);
    setBtnText(btnTextUndo);
  };

  useEffect(() => {
    if (isUndoRef.current) {
      isUndoRef.current = false;
      return;
    }

    currentRoundRef.current += 1;

    const currentPoints = {
      round: currentRoundRef.current,
      teamA: score.pointsA,
      teamB: score.pointsB
    };

    setPointsHistory((prevHistoryPoints) => [
      currentPoints,
      ...prevHistoryPoints
    ]);
  }, [score.pointsA, score.pointsB]);

  const dismissHistoryModal = () => {
    visible.setModals((prevModals) => ({
      ...prevModals,
      pointsHistory: false
    }));

    setConfirm(false);
    setBtnText(btnTextUndo);
    historyButton.setShowPointsHistory(false);
  };

  if (!visible.modals.pointsHistory) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.centeredView}>
        <div className={styles.modalView}>
          <span className={styles.mainText}>Rodadas</span>
          <div className={styles.teamsContainer}>
            <span className={styles.teamAText}>{currentTeamAName}</span>
            <span className={styles.teamBText}>{currentTeamBName}</span>
          </div>
          <div className={styles.listContainer}>
            <div className={styles.flatListContainer}>
              {pointsHistory.map((item, index) => (
                <div key={index} className={styles.listItem}>
                  <div className={styles.roundTextContainer}>
                    <span className={styles.roundText}>{`${item.round}`}</span>
                  </div>
                  <div className={styles.pointsTextContainer}>
                    <span className={styles.pointsText}>{`${item.teamA}`}</span>
                    <span className={styles.pointsText}>x</span>
                    <span className={styles.pointsText}>{`${item.teamB}`}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.buttonsContainer}>
            {pointsHistory.length > 1 && (
              <div className={styles.primaryButtonContainer}>
                <button
                  className={styles.buttonBase}
                  onClick={() => undoLastPoint()}
                  disabled={pointsHistory.length <= 1}
                >
                  <span className={styles.mainButtonText}>{btnText}</span>
                </button>
              </div>
            )}
            <div className={styles.secondaryButtonContainer}>
              <button
                className={styles.buttonBase}
                onClick={() => dismissHistoryModal()}
              >
                <span className={styles.buttonText}>Fechar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
