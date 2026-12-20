import { COMMON_MESSAGES } from './messages/common.messages';
import { ADMIN_MESSAGES } from './messages/admin.messages';
import { WATCH_MESSAGES } from './messages/watch.messages';

export const UI_MESSAGES = {
  COMMON: COMMON_MESSAGES,
  ...ADMIN_MESSAGES,
  ...WATCH_MESSAGES
} as const;