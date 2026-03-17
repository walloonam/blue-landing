import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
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

const PAGE_META = {
  '/today': {
    eyebrow: 'Execute',
    title: '지금 해야 할 일만 바로 보는 화면',
    description: '오늘은 실행에만 집중합니다. 중요한 3개와 바로 이어지는 블록만 먼저 확인합니다.',
    actions: [{ to: '/tasks', label: '할 일 정리하러 가기' }]
  },
  '/tasks': {
    eyebrow: 'Organize',
    title: '흩어진 일을 오늘 할 일로 정리하는 화면',
    description: '여기서 제목, 우선순위, 마감일을 정리하고 필요한 일만 시간 블록으로 넘깁니다.',
    actions: [{ to: '/calendar', label: '시간 배치하러 가기' }]
  },
  '/calendar': {
    eyebrow: 'Schedule',
    title: '정리한 일을 시간에 배치하는 화면',
    description: '캘린더는 복잡한 편집보다 배치 결과를 확인하는 데 집중합니다.',
    actions: [{ to: '/today', label: '오늘 실행 보러 가기' }]
  },
  '/routines': {
    eyebrow: 'Consistency',
    title: '짧게 체크하고 넘어가는 루틴 화면',
    description: '루틴은 길게 관리하지 않고, 오늘 체크와 주간 진척도만 빠르게 확인합니다.',
    actions: [{ to: '/reflection', label: '회고로 넘어가기' }]
  },
  '/reflection': {
    eyebrow: 'Daily Notes',
    title: '하루를 3문장으로 끝내는 화면',
    description: '회고는 길게 쓰지 않습니다. 오늘 마무리에 필요한 내용만 남깁니다.',
    actions: [{ to: '/today', label: '오늘 화면으로 돌아가기' }]
  },
  '/settings': {
    eyebrow: 'Local First',
    title: '꼭 필요한 설정과 백업만 다루는 화면',
    description: '자주 쓰는 값과 백업만 남겨서, 설정 화면도 복잡하지 않게 유지합니다.',
    actions: [{ to: '/tasks', label: '할 일 화면으로 가기' }]
  }
};

function AppLayout({ children }) {
  const location = useLocation();
  const pageMeta = PAGE_META[location.pathname] || PAGE_META['/today'];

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
          <div className="topbar-copy">
            <p className="eyebrow">{pageMeta.eyebrow}</p>
            <h2>{pageMeta.title}</h2>
            <p className="topbar-description">{pageMeta.description}</p>
          </div>
          <div className="toolbar-actions">
            <span className="pill shell-role">한 화면 한 목표</span>
            {pageMeta.actions.map((action) => (
              <NavLink key={action.to} to={action.to} className="primary-btn">
                {action.label}
              </NavLink>
            ))}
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
