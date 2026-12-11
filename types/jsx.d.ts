import type { EventData } from '@nativescript/core';

// Solid's DOM typings already cover the HTML-shaped MasonKit elements (<div>,
// <section>, <span>, <button>, ...). These add what NativeScript brings on top.
declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    // NativeScript events, for the renderer's `on:` namespace: `on:tap={...}`
    // listens for the event of that name with addEventListener. Names are case
    // sensitive, and events don't bubble. Solid 2's DOM typings no longer
    // declare `on:`.
    interface ElementAttributes<T> {
      /** A tap on the element. */
      'on:tap'?: NativeScriptEventHandler;
      /** The element joined the visual tree; `args.object` is its view. */
      'on:loaded'?: NativeScriptEventHandler;
      /** The element left the visual tree. */
      'on:unloaded'?: NativeScriptEventHandler;
      /** The element's laid-out size or position changed. */
      'on:layoutChanged'?: NativeScriptEventHandler;
    }

    interface IntrinsicElements {
      /** MasonKit's scroll container. */
      scroll: HTMLAttributes<HTMLElement>;
    }
  }
}

type NativeScriptEventHandler = (args: EventData) => void;
