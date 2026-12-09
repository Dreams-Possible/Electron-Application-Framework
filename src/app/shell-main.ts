import { app, BrowserWindow, dialog, ipcMain, Menu } from 'electron';
import type { IpcMainInvokeEvent, MenuItemConstructorOptions } from 'electron';
import type { ShellMenu } from './shell-contracts';

// 窗口菜单归 app 外壳；这里只提供固定菜单，不接受页面传入可执行动作。
export function registerShell() {
  const menus: Record<ShellMenu, MenuItemConstructorOptions[]> = {
    file: [
      { label: '关闭窗口', role: 'close' },
      { label: '退出应用', role: 'quit' },
    ],
    edit: [
      { label: '撤销', role: 'undo' },
      { label: '重做', role: 'redo' },
      { type: 'separator' },
      { label: '剪切', role: 'cut' },
      { label: '复制', role: 'copy' },
      { label: '粘贴', role: 'paste' },
      { label: '全选', role: 'selectAll' },
    ],
    view: [
      { label: '重新加载', role: 'reload' },
      { label: '开发者工具', role: 'toggleDevTools' },
      { type: 'separator' },
      { label: '实际大小', role: 'resetZoom' },
      { label: '放大', role: 'zoomIn' },
      { label: '缩小', role: 'zoomOut' },
      { label: '切换全屏', role: 'togglefullscreen' },
    ],
    help: [
      {
        label: '关于',
        click: () => {
          void dialog.showMessageBox({
            type: 'info',
            title: '关于',
            message: app.getName(),
            detail: `版本 ${app.getVersion()}`,
          });
        },
      },
    ],
  };

  // 所有平台统一使用窗口内的网页菜单入口，不另建系统应用菜单。
  Menu.setApplicationMenu(null);

  function senderWindow(event: IpcMainInvokeEvent) {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win || event.senderFrame !== win.webContents.mainFrame) {
      throw new Error('不允许的窗口请求');
    }
    return win;
  }

  ipcMain.handle('shell:info', (event) => {
    senderWindow(event);
    return {
      name: app.getName(),
      version: app.getVersion(),
    };
  });
  ipcMain.handle('shell:menu', (event, id: unknown, x: unknown, y: unknown) => {
    const win = senderWindow(event);
    if (
      typeof id !== 'string' ||
      !Object.hasOwn(menus, id) ||
      typeof x !== 'number' ||
      typeof y !== 'number' ||
      !Number.isFinite(x) ||
      !Number.isFinite(y)
    ) {
      throw new Error('菜单参数无效');
    }
    // Menu.popup 是 Electron 原生方法，提供菜单键盘导航及点击外部关闭行为。
    const [width, height] = win.getContentSize();
    const zoom = win.webContents.getZoomFactor();
    return new Promise<void>((resolve) => {
      Menu.buildFromTemplate(menus[id as ShellMenu]).popup({
        window: win,
        x: Math.max(0, Math.min(width, Math.round(x * zoom))),
        y: Math.max(0, Math.min(height, Math.round(y * zoom))),
        callback: resolve,
      });
    });
  });
}
