import { render, screen } from '@testing-library/react';
import App from './App';

test('renders WHOIS Lookup title', () => {
    render(<App />);
    expect(screen.getByText(/whois lookup/i)).toBeInTheDocument();
});
