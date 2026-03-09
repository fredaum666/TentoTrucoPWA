import storageKeys from '../constants/storageKeys';
import images from '../constants/images';

const defaults = {
  [storageKeys.teamAName]: 'Casa',
  [storageKeys.teamBName]: 'Visitante',
  [storageKeys.teamAAvatar]: images.avatar7,
  [storageKeys.teamBAvatar]: images.avatar9,
  [storageKeys.gameMode]: 1,
  [storageKeys.preventSleep]: true
};

export const applyDefaults = () => {
  try {
    const keys = Object.values(storageKeys);
    const hasAnyNull = keys.some((key) => localStorage.getItem(key) === null);

    if (hasAnyNull) {
      for (const [key, value] of Object.entries(defaults)) {
        if (
          [
            storageKeys.teamAAvatar,
            storageKeys.teamBAvatar,
            storageKeys.gameMode
          ].includes(key)
        ) {
          localStorage.setItem(key, JSON.stringify(value));
        } else {
          localStorage.setItem(key, value.toString());
        }
      }
    }
  } catch (e) {
    console.log('Failed to apply defaults', e);
  }
};
