import { useState } from 'react';
import { PageTitle } from '../components/PageTitle';
import { TeamDefinition } from '../components/TeamDefinition';
import { GameModes } from '../components/GameModes';
import { useSettingsContext } from '../context/SettingsContext';
import pages from '../constants/pages';
import storageKeys from '../constants/storageKeys';
import { saveConfig } from '../misc/saveConfig';
import dbUtils from '../database/database';
import styles from '../styles/Settings.module.css';

export default function Settings() {
  const { preventSleep, setPreventSleep } = useSettingsContext();
  const [confirm, setConfirm] = useState(false);
  const [btnText, setBtnText] = useState('Apagar');

  const toggleSwitch = () => {
    const newVal = !preventSleep;
    setPreventSleep(newVal);
    saveConfig(storageKeys.preventSleep, newVal);
  };

  const resetDatabase = () => {
    if (!confirm) {
      setConfirm(true);
      setBtnText('Confirma?');
      return;
    }
    dbUtils.resetDatabase();
    setBtnText('Apagar');
    setConfirm(false);
  };

  return (
    <div className={styles.container}>
      <PageTitle text="Configurações" />
      <div>
        <div className={styles.card}>
          <span className={styles.sectionTextTitle}>Equipes padrão</span>
          <TeamDefinition origin={pages.SETTINGS} />
        </div>
        <div className={styles.card}>
          <span className={styles.sectionTextTitle}>Rodadas padrão</span>
          <GameModes origin={pages.SETTINGS} />
        </div>
        <div className={styles.card}>
          <span className={styles.sectionTextTitle}>Manter tela ligada</span>
          <div className={styles.awakeSwitch}>
            <label className={styles.toggleLabel}>
              <input
                type="checkbox"
                className={styles.toggleInput}
                checked={preventSleep}
                onChange={toggleSwitch}
              />
              <span className={styles.toggleSlider} />
            </label>
          </div>
        </div>
        <div className={styles.card}>
          <span className={styles.sectionTextTitle}>Apagar histórico</span>
          <div className={styles.deleteButtonContainer}>
            <button
              onClick={resetDatabase}
              className={styles.deleteButton}
            >
              <span className={styles.deleteText}>{btnText}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
