import { ReactNode, useEffect, useState } from 'react';
import { VersionItem } from '../types/VersionItem';
import { VersionManifest } from '../types/VersionManifest';
import { VersionContext } from './VersionContext';

const SELECTED_VERSION_KEY = 'kromium-selected-version';
const LAST_SEEN_LATEST_KEY = 'kromium-last-seen-latest';

export function VersionProvider({ children }: { children: ReactNode }) {
  const [currentVersion, setCurrentVersion] = useState<string>('v2.0.0.150-b26');
  const [versions, setVersions] = useState<VersionItem[]>([
    {
      version: 'v2.0.0.150-b26',
      name: 'v2.0.0.150-b26',
      isLatest: true,
      releaseDate: '2026-12-29',
    },
    {
      version: 'v1.0.1.150-b21',
      name: 'v1.0.1.150-b21',
      isLatest: false,
      releaseDate: '2026-12-06',
    },
    {
      version: 'v1.0.0.150-b21',
      name: 'v1.0.0.150-b21',
      isLatest: false,
      releaseDate: '2026-12-05',
    },
    {
      version: 'v1.0.0.150-b20',
      name: 'v1.0.0.150-b20',
      isLatest: false,
      releaseDate: '2026-12-05',
    },
    {
      version: 'v1.0.0.150-b18',
      name: 'v1.0.0.150-b18',
      isLatest: false,
      releaseDate: '2026-12-05',
    },
    {
      version: 'v1.0.0.150-b16',
      name: 'v1.0.0.150-b16',
      isLatest: false,
      releaseDate: '2026-10-20',
    },
    {
      version: 'v1.0.0.150-b11',
      name: 'v1.0.0.150-b11',
      isLatest: false,
      releaseDate: '2026-09-26',
    },
  ]);
  const [latestVersion, setLatestVersion] = useState<string>('v2.0.0.150-b26');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/versions/manifest.json`, { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error('Manifest not found');
        return res.json() as Promise<VersionManifest>;
      })
      .then((data) => {
        if (data && data.versions && data.versions.length > 0) {
          setVersions(data.versions);
          setLatestVersion(data.latestVersion);

          try {
            const lastSeenLatest = localStorage.getItem(LAST_SEEN_LATEST_KEY);
            if (lastSeenLatest !== data.latestVersion) {
              localStorage.setItem(LAST_SEEN_LATEST_KEY, data.latestVersion);
              localStorage.removeItem(SELECTED_VERSION_KEY);
              setCurrentVersion(data.latestVersion);
              return;
            }

            const savedVersion = localStorage.getItem(SELECTED_VERSION_KEY);
            if (savedVersion && data.versions.some((v) => v.version === savedVersion)) {
              setCurrentVersion(savedVersion);
            } else {
              setCurrentVersion(data.latestVersion);
            }
          } catch {
            setCurrentVersion(data.latestVersion);
          }
        }
      })
      .catch((err) => {
        console.warn('Using default version manifest:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const handleSetVersion = (ver: string) => {
    setCurrentVersion(ver);
    try {
      if (ver === latestVersion) {
        localStorage.removeItem(SELECTED_VERSION_KEY);
      } else {
        localStorage.setItem(SELECTED_VERSION_KEY, ver);
      }
      localStorage.setItem(LAST_SEEN_LATEST_KEY, latestVersion);
    } catch {
      // Ignore storage access errors in restricted privacy modes
    }
  };

  return (
    <VersionContext.Provider
      value={{
        currentVersion,
        setVersion: handleSetVersion,
        versions,
        latestVersion,
        isLoading,
      }}
    >
      {children}
    </VersionContext.Provider>
  );
}
