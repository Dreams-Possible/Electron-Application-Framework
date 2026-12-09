// 仅声明跨进程传递的数据类型，不导入主进程或页面实现。
export type ShellMenu = 'file' | 'edit' | 'view' | 'help';
export interface ShellInfo {
  name: string;
  version: string;
}
export interface ShellApi {
  getInfo: () => Promise<ShellInfo>;
  openMenu: (menu: ShellMenu, x: number, y: number) => Promise<void>;
}
