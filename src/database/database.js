import Dexie from 'dexie';

const db = new Dexie('truco');
db.version(1).stores({
  matches: '++id, winnerTeam, loserTeam, time'
});

class DatabaseUtils {
  storeNewRow = async (data, callback, errorCallback) => {
    try {
      const trimData = {
        ...data,
        winnerTeam: data.winnerTeam.trim(),
        loserTeam: data.loserTeam.trim(),
        scoreList: JSON.stringify(data.scoreList)
      };
      const insertedId = await db.matches.add(trimData);
      callback(insertedId);
    } catch (error) {
      errorCallback(error);
    }
  };

  readDataOffset = async (page, offset, callback, errorCallback) => {
    return new Promise(async (resolve, reject) => {
      try {
        const skip = (parseInt(page) - 1) * offset;
        const rawData = await db.matches
          .orderBy('id')
          .reverse()
          .offset(skip)
          .limit(offset)
          .toArray();
        const parsedData = this.parseDatabaseResult(rawData);
        callback(parsedData);
        resolve(parsedData);
      } catch (error) {
        errorCallback(error);
        reject(error);
      }
    });
  };

  readAllData = async (callback, errorCallback) => {
    try {
      const rawData = await db.matches.orderBy('id').reverse().toArray();
      const parsedData = this.parseDatabaseResult(rawData);
      callback(parsedData);
    } catch (error) {
      errorCallback(error);
    }
  };

  getItem = async (id, callback, errorCallback) => {
    return new Promise(async (resolve, reject) => {
      try {
        const item = await db.matches.get(parseInt(id));
        if (!item) {
          errorCallback('Item not found');
          reject('Item not found');
          return;
        }
        const parsed = this.parseDatabaseResult([item]);
        callback(parsed[0]);
        resolve(parsed[0]);
      } catch (error) {
        errorCallback(error);
        reject(error);
      }
    });
  };

  deleteItem = async (id, callback, errorCallback) => {
    try {
      const item = await db.matches.get(parseInt(id));
      if (!item) {
        errorCallback('Item not found');
        return;
      }
      await db.matches.delete(parseInt(id));
      callback();
    } catch (error) {
      errorCallback(error);
    }
  };

  resetDatabase = async () => {
    await db.matches.clear();
  };

  parseDatabaseResult = (result) => {
    return result.map((item) => {
      const parsedItem = { ...item };
      if (typeof parsedItem.scoreList === 'string') {
        parsedItem.scoreList = JSON.parse(parsedItem.scoreList);
      }
      return parsedItem;
    });
  };
}

export default new DatabaseUtils();
