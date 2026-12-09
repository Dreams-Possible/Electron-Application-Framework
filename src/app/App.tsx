import { useEffect, useState } from 'react';
import type { ShellInfo, ShellMenu } from './shell-contracts';

// 这里只注册占位页面，实际功能后续再由 features 提供组件。
const pages = [
  {
    id: 'clock',
    label: '时钟',
    mark: '◷',
    description: '从网络校准时间，让每一天从准确的节奏开始。',
    empty: '校时、倒计时与秒表将在这里呈现。',
  },
  {
    id: 'weather',
    label: '天气',
    mark: '☼',
    description: '查看城市天气，安排接下来的每一天。',
    empty: '城市搜索与天气预报将在这里呈现。',
  },
  {
    id: 'calendar',
    label: '日历',
    mark: '▦',
    description: '浏览日期、节假日与历史上的今天。',
    empty: '年、月、日视图将在这里呈现。',
  },
  {
    id: 'logs',
    label: '日志',
    mark: '≡',
    description: '查看运行记录，了解每一次操作的结果。',
    empty: '实时记录与历史会话将在这里呈现。',
  },
  {
    id: 'settings',
    label: '设置',
    mark: '⚙',
    description: '管理外观、功能偏好与本地文件。',
    empty: '各功能的设置将在这里呈现。',
  },
] as const;
const menus: { id: ShellMenu; label: string }[] = [
  { id: 'file', label: '文件' },
  { id: 'edit', label: '编辑' },
  { id: 'view', label: '视图' },
  { id: 'help', label: '帮助' },
];

export default function App() {
  const [selected, setSelected] = useState<string>('clock');
  const [info, setInfo] = useState<ShellInfo>();
  const [error, setError] = useState('');
  const [openMenu, setOpenMenu] = useState<ShellMenu>();
  const page = pages.find((item) => item.id === selected) ?? pages[0];

  // useEffect 是 React Hook：挂载后读取一次信息，卸载后忽略迟到结果。
  useEffect(() => {
    let active = true;
    window.shell
      .getInfo()
      .then((value) => {
        if (!active) return;
        setInfo(value);
        document.title = value.name;
      })
      .catch(() => {
        if (active) setError('读取应用信息失败，请重新启动应用。');
      });
    return () => {
      active = false;
    };
  }, []);

  async function showMenu(id: ShellMenu, button: HTMLButtonElement) {
    // getBoundingClientRect 是浏览器 DOM 方法，取得按钮在当前页面中的位置。
    const bounds = button.getBoundingClientRect();
    setOpenMenu(id);
    try {
      await window.shell.openMenu(id, bounds.left, bounds.bottom);
    } catch {
      setError('打开菜单失败，请重试。');
    } finally {
      setOpenMenu(undefined);
      button.focus();
    }
  }

  return (
    <div className="app-shell">
      <header className="titlebar">
        <span className="app-name">{info?.name ?? '桌面信息台'}</span>
        {info && <span className="app-version">{info.version}</span>}
        <nav className="app-menus" aria-label="应用菜单">
          {menus.map((menu) => (
            <button
              key={menu.id}
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === menu.id}
              onClick={(event) => {
                void showMenu(menu.id, event.currentTarget);
              }}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  void showMenu(menu.id, event.currentTarget);
                }
              }}
            >
              {menu.label}
            </button>
          ))}
        </nav>
      </header>
      <aside className="sidebar">
        <nav className="page-navigation" aria-label="主导航">
          {pages.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={selected === item.id ? 'page' : undefined}
              onClick={() => setSelected(item.id)}
            >
              <span className="nav-mark" aria-hidden="true">
                {item.mark}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-status">
          <span aria-hidden="true">●</span> 桌面信息台
        </div>
      </aside>
      <main
        className="page-content"
        id="page-content"
        aria-labelledby="page-title"
      >
        <h1 id="page-title">{page.label}</h1>
        <p className="page-description">{page.description}</p>
        {error && (
          <p className="shell-error" role="alert">
            {error}
          </p>
        )}
        <section className="empty-state" aria-label={`${page.label}页面状态`}>
          <span className="empty-mark" aria-hidden="true">
            {page.mark}
          </span>
          <h2>{page.label}功能待接入</h2>
          <p>{page.empty}</p>
        </section>
      </main>
    </div>
  );
}
