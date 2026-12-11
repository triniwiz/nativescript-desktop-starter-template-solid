// The DOM Solid renders into, and the elements it can use. Must load first.
import './dom';
import { Application } from '@nativescript/core';
import { render } from '@nativescript-community/solid-js';
import { document } from 'dominative';
import { Home } from './components/Home';

Application.run({
  create: () => {
    render(() => <Home />, document.body);
    return document;
  },
});
