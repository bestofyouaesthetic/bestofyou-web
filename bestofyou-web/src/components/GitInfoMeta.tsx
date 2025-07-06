'use client';

import { useEffect } from 'react';

export default function GitInfoMeta() {
  useEffect(() => {
    const gitInfo = {
      commit: process.env.NEXT_PUBLIC_GIT_COMMIT || 'local',
      branch: process.env.NEXT_PUBLIC_GIT_BRANCH || 'local',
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
