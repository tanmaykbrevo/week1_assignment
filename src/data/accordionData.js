// Each node has: id (unique string), title, and optional children array.
// Children can nest infinitely deep — the component will handle any depth.

export const accordionData = [
  {
    id: '1',
    title: 'Frontend Development',
    children: [
      {
        id: '1-1',
        title: 'React',
        children: [
          {
            id: '1-1-1',
            title: 'Hooks',
            children: [
              { id: '1-1-1-1', title: 'useState', children: [] },
              { id: '1-1-1-2', title: 'useEffect', children: [] },
              { id: '1-1-1-3', title: 'useCallback', children: [] },
            ],
          },
          {
            id: '1-1-2',
            title: 'Performance',
            children: [
              { id: '1-1-2-1', title: 'React.memo', children: [] },
              { id: '1-1-2-2', title: 'useMemo', children: [] },
            ],
          },
        ],
      },
      {
        id: '1-2',
        title: 'CSS',
        children: [
          { id: '1-2-1', title: 'Flexbox', children: [] },
          { id: '1-2-2', title: 'Grid', children: [] },
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Backend Development',
    children: [
      {
        id: '2-1',
        title: 'Node.js',
        children: [
          { id: '2-1-1', title: 'Express', children: [] },
          { id: '2-1-2', title: 'Fastify', children: [] },
        ],
      },
      {
        id: '2-2',
        title: 'Databases',
        children: [
          { id: '2-2-1', title: 'PostgreSQL', children: [] },
          { id: '2-2-2', title: 'MongoDB', children: [] },
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'DevOps',
    children: [
      { id: '3-1', title: 'Docker', children: [] },
      { id: '3-2', title: 'Kubernetes', children: [] },
      { id: '3-3', title: 'CI/CD', children: [] },
    ],
  },
];
