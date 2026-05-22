// core/storage/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export const setItem = async (key: string, value: any) => {
  try {
    console.log(`Saving to storage: ${key} =`, value);

    const data = typeof value === 'string' ? value : JSON.stringify(value);

    await AsyncStorage.setItem(key, data);

    console.log(`Saved to storage: ${key} =`, data);
  } catch (error) {
    console.log('❌ AsyncStorage ERROR:', error);
  }
};

export const getItem = async (key: string) => {
  const data = await AsyncStorage.getItem(key);
  console.log(`Getting from storage: ${key} =`, data);
  try {
    return data ? JSON.parse(data) : null;
  } catch {
    return data;
  }
};

export const removeItem = async (key: string) => {
  await AsyncStorage.removeItem(key);
};
