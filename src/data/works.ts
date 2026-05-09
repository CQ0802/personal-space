/**
 * 代表作品数据（当前站点展示为 Coming soon / 即将推出）。
 * 将来恢复网格展示时可在此维护条目并接入 Works 组件。
 */
export type WorkEntry = {
  id: string;
  title: { en: string; zh: string };
  platform: { en: string; zh: string };
  type: { en: string; zh: string };
  metric: string;
  description: { en: string; zh: string };
  coverSrc: string;
  href: string;
};

export const works: WorkEntry[] = [];
