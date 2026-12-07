/**
 * SHELL APP CONFIGURATION - Required to load dash-academy MFE
 * 
 * This code shows how the shell app MUST configure Module Federation
 * to properly load and initialize dash-academy.
 * 
 * File: shell-app/src/features/mfe-loader.tsx (or similar)
 */

import { lazy, Suspense } from 'react';

/**
 * Step 1: Configure federation initialization
 * This MUST happen before importing the remote component
 */
const initializeDashAcademyMFE = async () => {
  // Load the remote entry point
  const remoteEntry = await import(
    /* webpackIgnore: true */
    'http://localhost:5174/dash-academy/remoteEntry.js'
  );

  // Define what React to share with the MFE
  const shareScope = {
    'react': {
      '19.2.4': {
        get: async () => (await import('react')).default,
      },
    },
    'react-dom': {
      '19.2.4': {
        get: async () => (await import('react-dom')).default,
      },
    },
  };

  // THIS IS THE CRITICAL STEP - Initialize the shared scope
  remoteEntry.init(shareScope);
};

/**
 * Step 2: Lazy load the remote component
 * Ensure initialization happens first
 */
const DashAcademyApp = lazy(() =>
  initializeDashAcademyMFE().then(() => {
    // Now safe to import the remote
    return import('dash-academy/AcademyApp');
  })
);

/**
 * Step 3: Use in your shell app with Suspense
 */
export function DashboardWithAcademy() {
  return (
    <Suspense fallback={<div>Loading Learning Academy...</div>}>
      <DashAcademyApp />
    </Suspense>
  );
}

/**
 * ALTERNATIVE: If shell also uses @originjs/vite-plugin-federation
 * 
 * vite.config.ts in shell app:
 * 
 * federation({
 *   name: 'shell-app',
 *   remotes: {
 *     'dash-academy': 'http://localhost:5174/dash-academy/remoteEntry.js',
 *   },
 *   shared: ['react', 'react-dom'],
 * })
 * 
 * Then usage becomes simpler:
 * 
 * const DashAcademyApp = lazy(() => import('dash-academy/AcademyApp'));
 */
