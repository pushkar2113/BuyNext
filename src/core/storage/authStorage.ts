// core/storage/authStorage.ts
import { getItem, removeItem, setItem } from './storage';

const KEYS = {
  TOKEN: 'USER_TOKEN',
  USER: 'USER_DATA',
  ONBOARDING: 'ONBOARDING_DONE',
};

export const saveToken = (token: string) => {
  return setItem(KEYS.TOKEN, token);
};

export const getToken = () => {
  return getItem(KEYS.TOKEN);
};

export const saveUser = (user: any) => {
  return setItem(KEYS.USER, user);
};

export const getUser = () => {
  return getItem(KEYS.USER);
};

export const setOnboardingDone = () => {
  return setItem(KEYS.ONBOARDING, true);
};

export const isOnboardingDone = () => {
  return getItem(KEYS.ONBOARDING);
};

export const clearAuth = async () => {
  await removeItem(KEYS.TOKEN);
  await removeItem(KEYS.USER);
  await removeItem(KEYS.ONBOARDING);
};
