# Module Federation Setup - dash-academy MFE

## Current Status
The `dash-academy` application is configured as a Vite-based Micro Frontend using `@originjs/vite-plugin-federation`.

**Remote Entry:** `/dash-academy/remoteEntry.js`
**Exposed Component:** `./AcademyApp`
**Shared Dependencies:** `react`, `react-dom`

## Common Error: "null is not an object (evaluating 'ReactSharedInternals.H.useRef')"

This error occurs when the **shell app does not properly initialize the Module Federation shared scope** before loading this MFE.

### Root Cause
The shell app must:
1. Import the remoteEntry and call its `init()` function
2. Pass its own React and react-dom into the shared scope
3. Ensure React is initialized in the global `__federation_shared__` object before the MFE renders

### Shell App Fix Required

**In the shell app that hosts dash-academy, add this initialization code:**

```typescript
import { createContext, useContext, lazy, Suspense } from 'react';

// 1. Initialize Module Federation shared scope BEFORE loading the remote
const initShareScope = async () => {
  const shareScope = {
    'react': {
      '19.2.4': {
        get: () => Promise.resolve(React),
        scope: 'default',
      },
    },
    'react-dom': {
      '19.2.4': {
        get: () => Promise.resolve(ReactDOM),
        scope: 'default',
      },
    },
  };

  // Initialize federation shared scope with your React
  const academyModule = await import('/dash-academy/remoteEntry.js');
  academyModule.init(shareScope);
};

// 2. Load the remote component
const AcademyApp = lazy(() =>
  initShareScope().then(() =>
    import('dash-academy/AcademyApp').then((m) => ({ default: m.default }))
  )
);

// 3. Use it in your app
export function MyShellApp() {
  return (
    <Suspense fallback={<div>Loading dash-academy...</div>}>
      <AcademyApp />
    </Suspense>
  );
}
```

### Key Points

- **React Version:** This MFE requires React `^19.2.4`. Shell must provide compatible version.
- **Shared Scope:** Both `react` and `react-dom` must be in the shared scope with matching versions.
- **Init Timing:** The `init()` function must be called BEFORE the first use of the remote component.
- **Version Matching:** If versions don't match exactly, enable `strictVersion: false` in shell's federation config.

### Alternative: Shell App Module Federation Config

If the shell app uses `@originjs/vite-plugin-federation`, configure it like this:

```typescript
federation({
  name: 'shell-app',
  remotes: {
    'dash-academy': 'http://localhost:5174/dash-academy/remoteEntry.js',
  },
  shared: ['react', 'react-dom'], // Share React with remotes
})
```

Then use it normally:
```typescript
const AcademyApp = lazy(() => import('dash-academy/AcademyApp'));
```

## Debugging

If you still see the React error:

1. **Check Browser Console** for the full error stack
2. **Look for Module Federation logs:**
   - `Error: Can not find module './AcademyApp'` = remoteEntry not initialized
   - `ReactSharedInternals.H.useRef` = React not shared
3. **Verify in DevTools:**
   - `window.__federation_shared__` should exist
   - `window.__federation_shared__.default` should have `react` and `react-dom`
4. **Check Network Tab:**
   - Verify `/dash-academy/remoteEntry.js` loads successfully
   - Verify `/dash-academy/assets/` resources load

## Build & Deployment

### Local Development
```bash
yarn dev  # Runs on localhost:5174
```

### Production Build
```bash
yarn build  # Outputs to dist/ with remoteEntry.js
```

The `base: '/dash-academy/'` in vite.config ensures correct asset paths when deployed as an MFE.

## MFE File Structure

```
dist/
├── remoteEntry.js          # Module Federation entry point
├── assets/
│   ├── __federation_exposed_AcademyApp-*.js
│   ├── react-*.js          # Shared React
│   ├── react-dom-*.js      # Shared ReactDOM
│   ├── index-*.js          # Main app bundle
│   └── style-*.css         # Styles
└── index.html              # Standalone HTML (for testing)
```

## Testing in Shell App

1. **Build this MFE:**
   ```bash
   yarn build
   ```

2. **Configure shell app** with proper federation setup (see above)

3. **Load the shell app** and navigate to dashboard/case

4. **If error occurs:**
   - Check browser console for detailed error
   - Verify React was passed to shared scope
   - Ensure versions are compatible

## Support

If the error persists, the shell app team needs to verify:
- Module Federation remotes configuration
- React initialization in shared scope
- Version compatibility between shell and MFE
