import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from '@/components/App';

const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error('index.html is missing the #root element');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
