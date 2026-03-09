import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { PageTitle } from '../components/PageTitle';
import { TeamDefinition } from '../components/TeamDefinition';
import { GameModes } from '../components/GameModes';
import { useSettingsContext } from '../context/SettingsContext';
import pages from '../constants/pages';
import styles from '../styles/NewGame.module.css';

export default function NewGame() {
  const navigate = useNavigate();
  const { currentTeamAName, currentTeamBName } = useSettingsContext();

  const startGame = () => {
    if (!currentTeamAName || !currentTeamBName) {
      toast('O nome das equipes não pode estar vazio!');
      return;
    }
    navigate(pages.SCOREBOARD, { replace: true });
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
      <PageTitle text="Novo Jogo" />
      <div className={styles.card}>
        <span className={styles.sectionTextTitle}>Equipes</span>
        <TeamDefinition origin={pages.NEW_GAME} />
      </div>
      <div className={styles.card}>
        <span className={styles.sectionTextTitle}>Rodadas</span>
        <GameModes origin={pages.NEW_GAME} />
      </div>
      <div className={styles.bottomContainer}>
        <div className={styles.buttonContainer}>
          <button className={styles.button} onClick={startGame}>
            <span className={styles.buttonText}>Iniciar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
