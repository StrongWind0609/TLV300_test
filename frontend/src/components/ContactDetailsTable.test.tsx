import { render, screen } from '@testing-library/react';
import ContactDetailsTable from './ContactDetailsTable';

test('renders contact details row', () => {
    const data = {
        registrant: 'ACME Inc.',
        technicalContact: 'US',
        administrativeContact: 'Admin Name',
        email: 'admin@example.com',
    };
    render(<ContactDetailsTable data={data} />);
    expect(screen.getByText(/contact details/i)).toBeInTheDocument();
    expect(screen.getByText('ACME Inc.')).toBeInTheDocument();
    expect(screen.getByText('admin@example.com')).toBeInTheDocument();
});
