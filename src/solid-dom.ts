import { aliasTagName } from 'dominative';

// Stands in for @nativescript-community/solid-js's own `src/dom.js` (see
// keepRuntimeGlobals in solid-workarounds.mjs). That module also copies every
// DOMiNATIVE class onto globalThis, replacing the runtime's `Event` and
// `EventTarget`. Solid doesn't need them: the renderer is given DOMiNATIVE's
// `document`.

// Solid 2 schedules every update with queueMicrotask.
if (typeof globalThis.queueMicrotask !== 'function') {
  globalThis.queueMicrotask = (callback) => {
    Promise.resolve()
      .then(callback)
      .catch((error) =>
        setTimeout(() => {
          throw error;
        }),
      );
  };
}

// Lets JSX use lowercase tags for every DOMiNATIVE element (`<page>`, `<frame>`).
aliasTagName((tag) => tag.toLowerCase());
