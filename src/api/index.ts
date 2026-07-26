export * from './types';
export * from './auth';
export * from './agendas';
export * from './news';
export * from './gallery';
export * from './ppid';
export * from './users';
export * from './logs';
export * from './profil';
export * from './layanan';

import { authApi } from './auth';
import { agendasApi } from './agendas';
import { newsApi } from './news';
import { galleryApi } from './gallery';
import { ppidApi } from './ppid';
import { usersApi } from './users';
import { logsApi } from './logs';
import { profilApi } from './profil';
import { layananApi } from './layanan';

export const api = {
  auth: authApi,
  agendas: agendasApi,
  news: newsApi,
  gallery: galleryApi,
  ppid: ppidApi,
  users: usersApi,
  logs: logsApi,
  profil: profilApi,
  layanan: layananApi,
};

export default api;
