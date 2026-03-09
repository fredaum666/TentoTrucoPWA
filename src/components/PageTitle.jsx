import { IoArrowBackOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useSettingsContext } from '../context/SettingsContext';
import styles from '../styles/PageTitle.module.css';

export const PageTitle = ({ text }) => {
  const navigate = useNavigate();
  const { defaultTeamAName, defaultTeamBName } = useSettingsContext();

  const goHome = () => {
    if (text === 'Configurações' && (!defaultTeamAName || !defaultTeamBName)) {
      toast('O nome das equipes não pode estar vazio!');
      return;
    }
    navigate(-1);
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.container}>
        <div className={styles.buttonContainer}>
          <button onClick={goHome}>
            <IoArrowBackOutline size={28} color="var(--color-secondary)" />
          </button>
        </div>
        <div className={styles.mainTextContainer}>
          <span className={styles.mainText}>{text}</span>
        </div>
      </div>
    </div>
  );
};
