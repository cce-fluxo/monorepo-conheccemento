import Constants from 'expo-constants';

// Acesso direto (process.env.EXPO_PUBLIC_...): é assim que o Expo embute o valor no build.
const apiUrl = process.env.EXPO_PUBLIC_API_URL;
if (!apiUrl)
  throw new Error('EXPO_PUBLIC_API_URL não definida. Copie apps/mobile/.env.example para .env.');

export const env = {
  apiUrl,
  appEnv: (Constants.expoConfig?.extra?.appEnv as string | undefined) ?? 'local',
  scheme: Constants.expoConfig?.scheme as string,
};
