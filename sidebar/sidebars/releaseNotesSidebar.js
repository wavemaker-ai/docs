/** @type {import('@docusaurus/plugin-content-docs').SidebarConfig} */
export default [
  {
    type: 'doc',
    id: 'release-notes/index',
    label: 'WaveMaker Releases',
  },
  {
    type: 'category',
    label: 'Release - Version 12',
    collapsible: true,
    collapsed: true,
    items: [
      {
        type: 'doc',
        id: 'release-notes/release-version-12/the-announcement',
        label: '📣 The Announcement ',
      },
      {
        type: 'category',
        label: '12.1.x',
        collapsible: true,
        collapsed: true,
        items: [
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-1-x/12.1.4',
            label: '12.1.4',
          },
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-1-x/12.1.3',
            label: '12.1.3',
          },
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-1-x/12.1.2',
            label: '12.1.2',
          },
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-1-x/12.1.1',
            label: '12.1.1',
          },
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-1-x/12.1.0',
            label: '12.1.0',
          },
        ],
      },
      {
        type: 'category',
        label: '12.0.x',
        collapsible: true,
        collapsed: true,
        items: [
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-0-x/12.0.2',
            label: '12.0.2',
          },
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-0-x/12.0.1',
            label: '12.0.1',
          },
          {
            type: 'doc',
            id: 'release-notes/release-version-12/version-12-0-x/12.0.0',
            label: '12.0.0',
          },
        ],
      },
    ],
  },
];
