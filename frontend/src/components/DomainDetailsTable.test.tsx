import { render, screen } from '@testing-library/react';
import DomainDetailsTable from './DomainDetailsTable';

test('renders domain details row', () => {
    const data = {
        domain: 'example.com',
        registrar: 'Registrar',
        createdAt: '2020-01-01',
        expiresAt: '2030-01-01',
        domainAgeDays: 1234,
        nameServers: 'ns1,ns2',
    };
    render(<DomainDetailsTable data={data} />);
    expect(screen.getByText(/domain details/i)).toBeInTheDocument();
    expect(screen.getByText('example.com')).toBeInTheDocument();
    const registrarNode = screen
        .getAllByText('Registrar')
        .find((el) => el.tagName.toLowerCase() === 'td');
    expect(registrarNode).toBeInTheDocument();
});
