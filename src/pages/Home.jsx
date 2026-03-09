import { useNavigate } from 'react-router-dom';
import { useSettingsContext } from '../context/SettingsContext';
import pages from '../constants/pages';
import styles from '../styles/Home.module.css';

export default function Home() {
  const navigate = useNavigate();

  const {
    currentTeamAAvatar,
    setCurrentTeamAAvatar,
    currentTeamAName,
    currentTeamBAvatar,
    setCurrentTeamBAvatar,
    setCurrentTeamAName,
    currentTeamBName,
    setCurrentTeamBName,
    defaultTeamAAvatar,
    defaultTeamAName,
    defaultTeamBName,
    defaultTeamBAvatar,
    currentGameMode,
    setCurrentGameMode,
    defaultGameMode
  } = useSettingsContext();

  const newGame = () => {
    if (!currentTeamAName) setCurrentTeamAName(defaultTeamAName);
    if (!currentTeamBName) setCurrentTeamBName(defaultTeamBName);
    if (!currentTeamAAvatar) setCurrentTeamAAvatar(defaultTeamAAvatar);
    if (!currentTeamBAvatar) setCurrentTeamBAvatar(defaultTeamBAvatar);
    if (!currentGameMode) setCurrentGameMode(defaultGameMode);
    navigate(pages.NEW_GAME);
  };

  return (
    <div
      className={styles.container}
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}assets/bg_center.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className={styles.firstSectionContainer}>
        <div className={styles.imageContainer}>
          <img src={`${import.meta.env.BASE_URL}assets/logo.png`} alt="Marcador de Truco" className={styles.image} />
        </div>
        <div className={styles.mainTextContainer}>
          <span className={styles.mainText}>Marcador de Truco</span>
          <span className={styles.subText}>
            Marque seus pontos e tenha um registro das partidas para tirar uma
            onda e compartilhar nas redes sociais.
          </span>
        </div>
      </div>
      <div className={styles.secondSectionContainer}>
        <div className={styles.buttonsContainer}>
          <div className={styles.primaryButtonContainer}>
            <button className={styles.button} onClick={newGame}>
              <span className={`${styles.buttonText} ${styles.mainButtonText}`}>
                Novo Jogo
              </span>
            </button>
          </div>
          <div className={styles.secondaryButtonContainer}>
            <button className={styles.button} onClick={() => navigate(pages.HISTORY)}>
              <span className={styles.buttonText}>Histórico</span>
            </button>
          </div>
          <div className={styles.secondaryButtonContainer}>
            <button className={styles.button} onClick={() => navigate(pages.SETTINGS)}>
              <span className={styles.buttonText}>Configurações</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
