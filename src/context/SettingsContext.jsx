import React, { createContext, useContext, useEffect, useState } from 'react';
import { applyDefaults } from '../misc/defaults';
import storageKeys from '../constants/storageKeys';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [defaultTeamAName, setDefaultTeamAName] = useState(null);
  const [defaultTeamBName, setDefaultTeamBName] = useState(null);
  const [defaultTeamAAvatar, setDefaultTeamAAvatar] = useState(null);
  const [defaultTeamBAvatar, setDefaultTeamBAvatar] = useState(null);
  const [defaultGameMode, setDefaultGameMode] = useState('');
  const [preventSleep, setPreventSleep] = useState(true);
  const [currentTeamAName, setCurrentTeamAName] = useState(null);
  const [currentTeamBName, setCurrentTeamBName] = useState(null);
  const [currentTeamAAvatar, setCurrentTeamAAvatar] = useState(null);
  const [currentTeamBAvatar, setCurrentTeamBAvatar] = useState(null);
  const [currentGameMode, setCurrentGameMode] = useState(null);

  useEffect(() => {
    applyDefaults();

    const teamAAvatarString = localStorage.getItem(storageKeys.teamAAvatar);
    const teamAAvatar = JSON.parse(teamAAvatarString);
    const teamBAvatarString = localStorage.getItem(storageKeys.teamBAvatar);
    const teamBAvatar = JSON.parse(teamBAvatarString);
    const gameModeString = localStorage.getItem(storageKeys.gameMode);
    const gameMode = Number(gameModeString);
    const preventSleepString = localStorage.getItem(storageKeys.preventSleep);
    const preventSleepValue = preventSleepString === 'true';

    setDefaultTeamAName(localStorage.getItem(storageKeys.teamAName));
    setDefaultTeamBName(localStorage.getItem(storageKeys.teamBName));
    setDefaultTeamAAvatar(teamAAvatar);
    setDefaultTeamBAvatar(teamBAvatar);
    setDefaultGameMode(gameMode);
    setPreventSleep(preventSleepValue);
  }, []);

  const values = {
    currentTeamAAvatar,
    setCurrentTeamAAvatar,
    currentTeamAName,
    currentTeamBAvatar,
    setCurrentTeamBAvatar,
    setCurrentTeamAName,
    currentTeamBName,
    setCurrentTeamBName,
    defaultTeamAAvatar,
    setDefaultTeamAAvatar,
    defaultTeamAName,
    setDefaultTeamAName,
    defaultTeamBName,
    defaultTeamBAvatar,
    setDefaultTeamBAvatar,
    setDefaultTeamBName,
    currentGameMode,
    setCurrentGameMode,
    defaultGameMode,
    setDefaultGameMode,
    preventSleep,
    setPreventSleep
  };

  return (
    <SettingsContext.Provider value={values}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettingsContext = () => {
  return useContext(SettingsContext);
};
