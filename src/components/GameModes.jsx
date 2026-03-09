import styles from '../styles/GameModes.module.css';
import { useSettingsContext } from '../context/SettingsContext';
import pages from '../constants/pages';
import { saveConfig } from '../misc/saveConfig';
import storageKeys from '../constants/storageKeys';
import { useState } from 'react';

export const GameModes = ({ origin }) => {
  const {
    currentGameMode,
    defaultGameMode,
    setCurrentGameMode,
    setDefaultGameMode
  } = useSettingsContext();

  const [value, setValue] = useState(null);

  const getGameMode = () => {
    if (origin === pages.SETTINGS) {
      return defaultGameMode;
    }
    if (origin === pages.NEW_GAME) {
      return currentGameMode;
    }
  };

  const gameModePicker = (itemValue) => {
    const numVal = Number(itemValue);
    setValue(numVal);

    if (origin === pages.SETTINGS) {
      setDefaultGameMode(numVal);
      setCurrentGameMode(numVal);
      saveConfig(storageKeys.gameMode, numVal);
      return;
    }
    if (origin === pages.NEW_GAME) {
      setCurrentGameMode(numVal);
      return;
    }
  };

  return (
    <div className={styles.pickerContainer}>
      <span style={{ marginRight: '8px', display: 'flex', alignItems: 'center' }}>🃏</span>
      <select
        className={styles.picker}
        value={value ?? getGameMode() ?? 1}
        onChange={(e) => gameModePicker(e.target.value)}
      >
        <option value={1}>Uma rodada</option>
        <option value={2}>Melhor de 3 (Quem faz 2)</option>
        <option value={3}>Melhor de 5 (Quem faz 3)</option>
        <option value={4}>Melhor de 7 (Quem faz 4)</option>
      </select>
    </div>
  );
};
