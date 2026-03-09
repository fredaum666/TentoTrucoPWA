import { ScoreBoardCTAs } from './ScoreBoardCTAs';
import styles from '../styles/BoardOptionsModal.module.css';

export const BoardOptionsModal = ({
  visible,
  handleClickHistory,
  setModal
}) => {
  if (!visible) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.centeredView}>
        <div className={styles.modalView}>
          <ScoreBoardCTAs
            pointsHistory={handleClickHistory}
            setModal={setModal}
          />
        </div>
      </div>
    </div>
  );
};
