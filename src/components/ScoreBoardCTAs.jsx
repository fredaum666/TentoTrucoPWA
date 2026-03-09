import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettingsContext } from '../context/SettingsContext';
import pages from '../constants/pages';
import styles from '../styles/ScoreBoardCTAs.module.css';

export const ScoreBoardCTAs = ({ pointsHistory, setModal }) => {
  const navigate = useNavigate();
  const { setCurrentTeamAName, setCurrentTeamBName } = useSettingsContext();

  const [confirm, setConfirm] = useState(false);
  const [btnText, setBtnText] = useState('Encerrar jogo');

  const navHomeScreen = () => {
    if (!confirm) {
      setConfirm(true);
      setBtnText('Confirma?');
      return;
    }
    setCurrentTeamAName('');
    setCurrentTeamBName('');
    navigate(pages.HOME, { replace: true });
  };

  const dismissModal = () => {
    setModal(false);
    setConfirm(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.primaryButtonContainer}>
        <button
          className={styles.buttonBase}
          onClick={() => pointsHistory()}
        >
          <span className={styles.mainButtonText}>Rodadas</span>
        </button>
      </div>
      <div className={styles.secondaryButtonContainer}>
        <button
          className={styles.buttonBase}
          onClick={navHomeScreen}
        >
          <span className={styles.buttonText}>{btnText}</span>
        </button>
      </div>
      <div className={styles.secondaryButtonContainer}>
        <button
          className={styles.buttonBase}
          onClick={dismissModal}
        >
          <span className={styles.buttonText}>Voltar</span>
        </button>
      </div>
    </div>
  );
};
