import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import TodayPage from './pages/TodayPage';
import TasksPage from './pages/TasksPage';
import CalendarPage from './pages/CalendarPage';
import RoutinesPage from './pages/RoutinesPage';
import ReflectionPage from './pages/ReflectionPage';
import SettingsPage from './pages/SettingsPage';
import './index.css';

const MENUS = [
  { to: '/today', label: '오늘' },
  { to: '/tasks', label: '할 일' },
  { to: '/calendar', label: '캘린더' },
  { to: '/routines', label: '루틴' },
  { to: '/reflection', label: '회고' },
  { to: '/settings', label: '설정/백업' }
];

function AppLayout({ children }) {
  return (
    <div className="tool-shell">
      <div className="backdrop"></div>
      <aside className="sidebar">
        <div className="brand-block">
          <span className="brand-mark" aria-hidden="true"></span>
          <div>
            <strong>My Flow</strong>
            <p>개인 관리툴</p>
          </div>
        </div>

        <nav className="side-nav">
          {MENUS.map((menu) => (
            <NavLink
              key={menu.to}
              to={menu.to}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              {menu.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-card">
          <p>이번 주 나의 목표</p>
          <strong>중요한 일 3개 먼저 끝내기</strong>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">내 작업실</p>
            <h2>데일리 컨트롤 센터</h2>
          </div>
          <div className="toolbar-actions">
            <button className="ghost-btn">리마인더 2</button>
            <button className="primary-btn">새 할 일</button>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/today" replace />} />
        <Route path="/today" element={<TodayPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/routines" element={<RoutinesPage />} />
        <Route path="/reflection" element={<ReflectionPage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* Back-compat routes from the earlier prototype */}
        <Route path="/dashboard" element={<Navigate to="/today" replace />} />
        <Route path="/projects" element={<Navigate to="/routines" replace />} />
        <Route path="/team" element={<Navigate to="/reflection" replace />} />
      </Routes>
    </AppLayout>
  );
}
