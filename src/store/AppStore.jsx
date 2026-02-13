import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadState, saveState } from './storage.js';
import { clamp, toISODate, uid } from './utils.js';
import { makeInitialState } from './initialState.js';

const AppStoreContext = createContext(null);

function normalizeImportedState(state) {
  if (!state || typeof state !== 'object') return null;
  if (!Array.isArray(state.tasks)) return null;
  if (!Array.isArray(state.blocks)) return null;
  if (!Array.isArray(state.routines)) return null;
  if (!state.reflections || typeof state.reflections !== 'object') return null;
  if (!state.settings || typeof state.settings !== 'object') return null;
  return state;
}

function reducer(state, action) {
  switch (action.type) {
    case 'TASK_ADD': {
      const now = new Date().toISOString();
      const task = {
        id: uid('task'),
        title: action.title?.trim() || '새 할 일',
        bucket: action.bucket || 'inbox',
        status: 'todo',
        priority: action.priority || 'mid',
        dueDate: action.dueDate || null,
        estimateMin: action.estimateMin ?? null,
        tags: action.tags || [],
        link: action.link || '',
        top3Rank: null,
        createdAt: now,
        updatedAt: now,
        completedAt: null
      };
      return { ...state, tasks: [task, ...state.tasks] };
    }
    case 'TASK_UPDATE': {
      const now = new Date().toISOString();
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id ? { ...t, ...action.patch, updatedAt: now } : t
        )
      };
    }
    case 'TASK_TOGGLE_DONE': {
      const now = new Date().toISOString();
      return {
        ...state,
        tasks: state.tasks.map((t) => {
          if (t.id !== action.id) return t;
          const nextStatus = t.status === 'done' ? 'todo' : 'done';
          return {
            ...t,
            status: nextStatus,
            completedAt: nextStatus === 'done' ? now : null,
            updatedAt: now
          };
        })
      };
    }
    case 'TASK_DELETE': {
      const tasks = state.tasks.filter((t) => t.id !== action.id);
      const blocks = state.blocks.map((b) => (b.taskId === action.id ? { ...b, taskId: null } : b));
      return { ...state, tasks, blocks };
    }
    case 'TASK_SET_TOP3': {
      const rank = clamp(action.rank, 1, 3);
      return {
        ...state,
        tasks: state.tasks.map((t) => {
          if (t.id === action.id) return { ...t, top3Rank: rank };
          if (t.top3Rank === rank) return { ...t, top3Rank: null };
          return t;
        })
      };
    }
    case 'TASK_CLEAR_TOP3': {
      return { ...state, tasks: state.tasks.map((t) => ({ ...t, top3Rank: null })) };
    }
    case 'BLOCK_ADD': {
      const block = {
        id: uid('blk'),
        date: action.date,
        startMin: action.startMin,
        durationMin: action.durationMin,
        kind: action.kind || 'task',
        title: action.title || '블록',
        taskId: action.taskId || null
      };
      return { ...state, blocks: [...state.blocks, block] };
    }
    case 'BLOCK_DELETE': {
      return { ...state, blocks: state.blocks.filter((b) => b.id !== action.id) };
    }
    case 'ROUTINE_ADD': {
      const routine = { id: uid('rt'), title: action.title?.trim() || '새 루틴', targetPerWeek: action.targetPerWeek ?? 5, logs: {} };
      return { ...state, routines: [routine, ...state.routines] };
    }
    case 'ROUTINE_TOGGLE_TODAY': {
      const date = action.date;
      return {
        ...state,
        routines: state.routines.map((r) => {
          if (r.id !== action.id) return r;
          const prev = r.logs?.[date] ? 1 : 0;
          const next = prev ? 0 : 1;
          return { ...r, logs: { ...(r.logs || {}), [date]: next } };
        })
      };
    }
    case 'REFLECTION_SET': {
      const date = action.date || toISODate(new Date());
      const prev = state.reflections?.[date] || { good: '', bad: '', next: '', updatedAt: null };
      return {
        ...state,
        reflections: {
          ...state.reflections,
          [date]: { ...prev, ...action.patch, updatedAt: new Date().toISOString() }
        }
      };
    }
    case 'SETTINGS_SET': {
      return { ...state, settings: { ...state.settings, ...action.patch } };
    }
    case 'IMPORT_STATE': {
      const normalized = normalizeImportedState(action.state);
      if (!normalized) return state;
      return normalized;
    }
    case 'RESET_STATE': {
      return makeInitialState();
    }
    default:
      return state;
  }
}

export function AppStoreProvider({ children }) {
  const loaded = loadState();
  const [state, dispatch] = useReducer(reducer, loaded || makeInitialState());

  useEffect(() => {
    const id = setTimeout(() => {
      saveState(state);
    }, 150);
    return () => clearTimeout(id);
  }, [state]);

  const api = useMemo(() => ({ state, dispatch }), [state]);
  return <AppStoreContext.Provider value={api}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider');
  return ctx;
}

