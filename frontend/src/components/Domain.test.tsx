import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Domain from './Domain';

const mockWhois = (response: any, ok: boolean = true) => {
    global.fetch = jest.fn(() =>
        Promise.resolve({
            ok,
            json: () => Promise.resolve(response),
        } as Response)
    );
};

afterEach(() => {
    jest.resetAllMocks();
});

test('submits and renders domain details table', async () => {
    mockWhois({
        domainInfo: {
            domain: 'example.com',
            registrar: 'Example Registrar',
            createdAt: '2020-01-01',
            expiresAt: '2030-01-01',
            domainAgeDays: 1000,
            nameServers: 'ns1.example.com,ns2.example.com',
        },
    });

    render(<Domain />);

    fireEvent.change(screen.getByLabelText(/domain name/i), {
        target: { value: 'example.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: /lookup domain/i }));

    await waitFor(() =>
        expect(screen.getByText(/domain details/i)).toBeInTheDocument()
    );

    expect(screen.getByText('example.com')).toBeInTheDocument();
    expect(screen.getByText('Example Registrar')).toBeInTheDocument();
});

test('shows error on failed fetch', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 500 } as Response));
    render(<Domain />);

    fireEvent.change(screen.getByLabelText(/domain name/i), {
        target: { value: 'example.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: /lookup domain/i }));

    await waitFor(() =>
        expect(screen.getByText(/error/i)).toBeInTheDocument()
    );
});
