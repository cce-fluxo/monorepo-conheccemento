// Tipos globais do Expo (process.env, require do Metro). O `expo start` gera o expo-env.d.ts com
// esta mesma linha, mas ele fica fora do git: sem este arquivo, o CI e quem nunca rodou o Expo
// veriam outro tipo para process.env, e o lint mudaria de resultado de máquina para máquina.
/// <reference types="expo/types" />
