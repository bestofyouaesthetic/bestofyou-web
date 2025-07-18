'use client';

import { useEffect } from 'react';

export default function GitInfoMeta() {
  useEffect(() => {
    const gitInfo = {
      commit: process.env.GIT_COMMIT || process.env.COMMIT_REF || 'local',
      branch: process.env.BRANCH || process.env.HEAD || 'local',
      timestamp: process.env.NEXT_PUBLIC_GIT_TIMESTAMP || new Date().toISOString(),
    };

    const meta = document.createElement('meta');
    meta.name = 'git-info';
    meta.content = JSON.stringify(gitInfo);
    document.head.appendChild(meta);

    return () => {
      meta.remove();
    };
  }, []);

  return null;
}
