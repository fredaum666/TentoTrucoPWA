import storageKeys from '../constants/storageKeys';

export const saveConfig = (key, value) => {
  switch (key) {
    case storageKeys.teamAName:
      localStorage.setItem(storageKeys.teamAName, value);
      break;
    case storageKeys.teamBName:
      localStorage.setItem(storageKeys.teamBName, value);
      break;
    case storageKeys.teamAAvatar: {
      const jsonAValue = JSON.stringify(value);
      localStorage.setItem(storageKeys.teamAAvatar, jsonAValue);
      break;
    }
    case storageKeys.teamBAvatar: {
      const jsonBValue = JSON.stringify(value);
      localStorage.setItem(storageKeys.teamBAvatar, jsonBValue);
      break;
    }
    case storageKeys.gameMode:
      localStorage.setItem(storageKeys.gameMode, value.toString());
      break;
    case storageKeys.preventSleep:
      localStorage.setItem(storageKeys.preventSleep, value.toString());
      break;
    default:
      console.log('Unknown setting', key);
  }
};
