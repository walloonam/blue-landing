import { toISODate, uid } from './utils.js';

const today = toISODate(new Date());

export function makeInitialState() {
  return {
    settings: {
      dayStart: '09:00',
      rolloverRule: 'nextDay',
      defaultFocusMin: 50
    },
    tasks: [
      {
        id: uid('task'),
        title: '기획 문서 1차 정리',
        bucket: 'today',
        status: 'todo',
        priority: 'high',
        dueDate: today,
        estimateMin: 45,
        tags: ['문서'],
        link: '',
        top3Rank: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completedAt: null
      },
      {
        id: uid('task'),
        title: '핵심 기능 화면 1개 완성',
        bucket: 'today',
        status: 'todo',
        priority: 'mid',
        dueDate: today,
        estimateMin: 90,
        tags: ['개발'],
        link: '',
        top3Rank: 2,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completedAt: null
      },
      {
        id: uid('task'),
        title: '운동 30분',
        bucket: 'today',
        status: 'todo',
        priority: 'low',
        dueDate: today,
        estimateMin: 30,
        tags: ['건강'],
        link: '',
        top3Rank: 3,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completedAt: null
      }
    ],
    blocks: [
      {
        id: uid('blk'),
        date: today,
        startMin: 9 * 60 + 30,
        durationMin: 50,
        kind: 'focus',
        title: '집중 블록',
        taskId: null
      },
      {
        id: uid('blk'),
        date: today,
        startMin: 11 * 60,
        durationMin: 30,
        kind: 'meeting',
        title: '회의',
        taskId: null
      },
      {
        id: uid('blk'),
        date: today,
        startMin: 15 * 60,
        durationMin: 50,
        kind: 'focus',
        title: '집중 블록',
        taskId: null
      }
    ],
    routines: [
      {
        id: uid('rt'),
        title: '아침 계획 3분',
        targetPerWeek: 5,
        logs: {}
      },
      {
        id: uid('rt'),
        title: '딥워크 2세션',
        targetPerWeek: 4,
        logs: {}
      }
    ],
    reflections: {
      [today]: {
        good: '',
        bad: '',
        next: '',
        updatedAt: new Date().toISOString()
      }
    }
  };
}

