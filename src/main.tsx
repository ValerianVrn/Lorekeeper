import { render } from 'preact';
import { App } from './ui/App.tsx';
import './art/art.css';
import './ui/base.css';

const root = document.getElementById('app');
if (root) render(<App />, root);
