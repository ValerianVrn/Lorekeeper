import { render } from 'preact';
import { workOffline } from './install.ts';
import { App } from './ui/App.tsx';
import './art/art.css';
import './ui/base.css';
import './ui/calm.css';

const root = document.getElementById('app');
if (root) render(<App />, root);
workOffline();
