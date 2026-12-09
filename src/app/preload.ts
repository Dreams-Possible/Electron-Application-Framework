import { contextBridge, ipcRenderer } from 'electron';
import type { ShellApi } from './shell-contracts';

// Electron 的 contextBridge 只向页面暴露这两个受限动作，不暴露原始 IPC。
const shell: ShellApi = {
  getInfo: () => ipcRenderer.invoke('shell:info'),
  openMenu: (menu, x, y) => ipcRenderer.invoke('shell:menu', menu, x, y),
};
contextBridge.exposeInMainWorld('shell', shell);
