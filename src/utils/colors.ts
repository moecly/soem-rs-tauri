import { ALState } from '../types/ethercat';

export const alStateColors: Record<ALState, string> = {
  [ALState.INIT]: '#8c8c8c',
  [ALState.PREOP]: '#faad14',
  [ALState.SAFEOP]: '#1677ff',
  [ALState.OP]: '#52c41a',
  [ALState.BOOT]: '#722ed1',
  [ALState.ERROR]: '#ff4d4f',
};

export function getAlStateColor(state: ALState): string {
  return alStateColors[state] || '#8c8c8c';
}
