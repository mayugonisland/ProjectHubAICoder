// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ProjectHubAICoder title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ProjectHubAICoder/i);
    expect(titleElement).toBeInTheDocument();
});
