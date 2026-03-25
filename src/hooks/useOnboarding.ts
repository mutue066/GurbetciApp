import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const ONBOARDING_KEY = 'hasCompletedOnboarding';
const HOME_CURRENCY_KEY = 'homeCurrency';

async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === 'web') {
    return localStorage.getItem(key);
  }
  return SecureStore.getItemAsync(key);
}

async function setItem(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function deleteItem(key: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export async function getOnboardingStatus(): Promise<boolean> {
  const value = await getItem(ONBOARDING_KEY);
  return value === 'true';
}

export async function completeOnboarding(homeCurrency: string): Promise<void> {
  await setItem(HOME_CURRENCY_KEY, homeCurrency);
  await setItem(ONBOARDING_KEY, 'true');
}

export async function getHomeCurrency(): Promise<string> {
  return (await getItem(HOME_CURRENCY_KEY)) ?? 'EUR';
}

export async function resetOnboarding(): Promise<void> {
  await deleteItem(ONBOARDING_KEY);
  await deleteItem(HOME_CURRENCY_KEY);
}
