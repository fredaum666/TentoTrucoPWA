import styles from '../styles/EndMatchModal.module.css';

export const EndMatchModal = ({
  modals,
  dismissModal,
  winsA,
  winsB,
  max,
  getWinnerTeamName
}) => {
  if (!modals.endOfMatch) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.centeredView}>
        <div className={styles.modalView}>
          <span className={styles.mainText}>Fim da rodada</span>
          <span className={styles.roundText}>Rodada {winsA + winsB}</span>
          <span className={styles.roundText}>Melhor de {max}</span>
          <div className={styles.mainImageContainer}>
            <img
              src={`${import.meta.env.BASE_URL}assets/trophy.png`}
              alt="trophy"
              className={styles.image}
            />
          </div>
          <div className={styles.winnerTeamTextContainer}>
            <span className={styles.teamText}>{getWinnerTeamName()}</span>
          </div>
          <div className={styles.buttonContainer}>
            <button
              className={styles.button}
              onClick={() => dismissModal()}
            >
              <span className={styles.buttonText}>Próxima rodada</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
