import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import images from '../constants/images';
import { useSettingsContext } from '../context/SettingsContext';
import { PageTitle } from '../components/PageTitle';
import storageKeys from '../constants/storageKeys';
import { saveConfig } from '../misc/saveConfig';
import pages from '../constants/pages';
import styles from '../styles/ChooseAvatar.module.css';

export default function ChooseAvatar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const teamName = searchParams.get('teamName');
  const origin = searchParams.get('origin');

  const {
    currentTeamAName,
    currentTeamBName,
    defaultTeamAName,
    defaultTeamBName,
    currentTeamAAvatar,
    setCurrentTeamAAvatar,
    currentTeamBAvatar,
    setCurrentTeamBAvatar,
    defaultTeamAAvatar,
    setDefaultTeamAAvatar,
    defaultTeamBAvatar,
    setDefaultTeamBAvatar
  } = useSettingsContext();

  const avatars = [
    images.avatar1,
    images.avatar2,
    images.avatar3,
    images.avatar4,
    images.avatar5,
    images.avatar6,
    images.avatar7,
    images.avatar8,
    images.avatar9
  ];

  const states = {
    [pages.SETTINGS]: {
      [storageKeys.teamAName]: defaultTeamAName,
      [storageKeys.teamBName]: defaultTeamBName,
      [storageKeys.teamAAvatar]: defaultTeamAAvatar,
      [storageKeys.teamBAvatar]: defaultTeamBAvatar
    },
    [pages.NEW_GAME]: {
      [storageKeys.teamAName]: currentTeamAName,
      [storageKeys.teamBName]: currentTeamBName,
      [storageKeys.teamAAvatar]: currentTeamAAvatar,
      [storageKeys.teamBAvatar]: currentTeamBAvatar
    }
  };

  const getCurrentAvatarClass = (item) => {
    if (
      teamName === states[origin]?.[storageKeys.teamAName] &&
      item === states[origin]?.[storageKeys.teamAAvatar]
    ) {
      return `${styles.item} ${styles.selectedAvatar}`;
    }
    if (
      teamName === states[origin]?.[storageKeys.teamBName] &&
      item === states[origin]?.[storageKeys.teamBAvatar]
    ) {
      return `${styles.item} ${styles.selectedAvatar}`;
    }
    if (
      teamName === states[origin]?.[storageKeys.teamAName] &&
      item === states[origin]?.[storageKeys.teamBAvatar]
    ) {
      return `${styles.item} ${styles.adversaryAvatar}`;
    }
    if (
      teamName === states[origin]?.[storageKeys.teamBName] &&
      item === states[origin]?.[storageKeys.teamAAvatar]
    ) {
      return `${styles.item} ${styles.adversaryAvatar}`;
    }
    return `${styles.item} ${styles.defaultAvatarStatus}`;
  };

  const isDisabled = (item) => {
    return (
      (teamName === currentTeamAName &&
        item === states[origin]?.[storageKeys.teamBAvatar]) ||
      (teamName === currentTeamBName &&
        item === states[origin]?.[storageKeys.teamAAvatar])
    );
  };

  const selectAvatar = (item) => {
    if (isDisabled(item)) {
      toast('Já escolhido pela outra equipe.');
      return;
    }

    if (teamName === states[origin]?.[storageKeys.teamAName] && origin === pages.SETTINGS) {
      setDefaultTeamAAvatar(item);
      setCurrentTeamAAvatar(item);
      saveConfig(storageKeys.teamAAvatar, item);
    }
    if (teamName === states[origin]?.[storageKeys.teamAName] && origin === pages.NEW_GAME) {
      setCurrentTeamAAvatar(item);
    }
    if (teamName === states[origin]?.[storageKeys.teamBName] && origin === pages.SETTINGS) {
      setDefaultTeamBAvatar(item);
      setCurrentTeamBAvatar(item);
      saveConfig(storageKeys.teamBAvatar, item);
    }
    if (teamName === states[origin]?.[storageKeys.teamBName] && origin === pages.NEW_GAME) {
      setCurrentTeamBAvatar(item);
    }

    navigate(-1);
  };

  return (
    <div className={styles.container}>
      <PageTitle text="Selecione Avatar" />
      <span className={styles.teamText}>{teamName}</span>
      <div className={styles.gridContainer}>
        {avatars.map((item, idx) => (
          <button
            key={idx}
            onClick={() => selectAvatar(item)}
            className={getCurrentAvatarClass(item)}
          >
            <img
              src={item}
              alt={`avatar ${idx + 1}`}
              className={styles.image}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
