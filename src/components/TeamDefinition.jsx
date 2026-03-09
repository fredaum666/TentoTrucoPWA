import { useNavigate } from 'react-router-dom';
import styles from '../styles/TeamDefinition.module.css';
import { useSettingsContext } from '../context/SettingsContext';
import pages from '../constants/pages';
import { saveConfig } from '../misc/saveConfig';
import storageKeys from '../constants/storageKeys';

export const TeamDefinition = ({ origin }) => {
  const navigate = useNavigate();
  const MAX_CHARS = 15;

  const {
    currentTeamAAvatar,
    currentTeamAName,
    setCurrentTeamAName,
    currentTeamBAvatar,
    currentTeamBName,
    setCurrentTeamBName,
    defaultTeamAAvatar,
    defaultTeamAName,
    setDefaultTeamAName,
    defaultTeamBAvatar,
    defaultTeamBName,
    setDefaultTeamBName
  } = useSettingsContext();

  const renderTeamAComponent = () => {
    if (origin === pages.SETTINGS) {
      return renderSingleTeamDefinition(
        defaultTeamAName,
        defaultTeamAAvatar,
        (text) => {
          setDefaultTeamAName(text);
          setCurrentTeamAName(text);
          saveConfig(storageKeys.teamAName, text);
        },
        'A'
      );
    }
    if (origin === pages.NEW_GAME) {
      return renderSingleTeamDefinition(
        currentTeamAName,
        currentTeamAAvatar,
        (text) => setCurrentTeamAName(text),
        'A'
      );
    }
  };

  const renderTeamBComponent = () => {
    if (origin === pages.SETTINGS) {
      return renderSingleTeamDefinition(
        defaultTeamBName,
        defaultTeamBAvatar,
        (text) => {
          setDefaultTeamBName(text);
          setCurrentTeamBName(text);
          saveConfig(storageKeys.teamBName, text);
        },
        'B'
      );
    }
    if (origin === pages.NEW_GAME) {
      return renderSingleTeamDefinition(
        currentTeamBName,
        currentTeamBAvatar,
        (text) => setCurrentTeamBName(text),
        'B'
      );
    }
  };

  const renderSingleTeamDefinition = (teamName, avatar, handleTextChange, team) => (
    <div key={team} className={styles.teamSettingsContainer}>
      <button
        className={styles.avatarContainer}
        onClick={() =>
          navigate(`${pages.CHOOSE_AVATAR}?teamName=${encodeURIComponent(teamName)}&origin=${encodeURIComponent(origin)}`)
        }
      >
        <img src={avatar} alt={teamName} className={styles.avatar} />
      </button>
      <div className={styles.teamInputContainer}>
        <input
          className={styles.teamInputText}
          maxLength={MAX_CHARS}
          defaultValue={teamName}
          placeholder="Adicione um nome"
          onChange={(e) => handleTextChange(e.target.value)}
        />
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      {renderTeamAComponent()}
      {renderTeamBComponent()}
    </div>
  );
};
