import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// 页面启动入口：只挂载应用外壳，不承载功能业务。
const container = document.getElementById('root');
if (!container) throw new Error('找不到应用挂载容器');
createRoot(container).render(<App />);
