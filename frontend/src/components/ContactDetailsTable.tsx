import React, { useMemo } from 'react';
import { ContactInfo } from '../hooks/useWhois';

interface ContactItem {
  readonly name: string;
  readonly key: keyof ContactInfo;
  readonly formatter?: (value: unknown) => string | React.ReactElement;
}

const CONTACT_ITEMS: readonly ContactItem[] = [
  { name: 'Registrant', key: 'registrant' },
  { name: 'Technical Contact', key: 'technicalContact' },
  { name: 'Administrative Contact', key: 'administrativeContact' },
  {
    name: 'Email',
    key: 'email',
    formatter: (value) => value ? (
      <a href={`mailto:${value}`} className="email-link">
        {String(value)}
      </a>
    ) : 'N/A'
  },
] as const;

interface ContactDetailsTableProps {
  readonly data: ContactInfo;
}

const ContactDetailsTable: React.FC<ContactDetailsTableProps> = ({ data }) => {
  const formattedData = useMemo(() => {
    return CONTACT_ITEMS.map(item => ({
      ...item,
      value: item.formatter ? item.formatter(data[item.key]) : String(data[item.key] ?? 'N/A')
    }));
  }, [data]);

  return (
    <div className="card">
      <h2 className="section-title">Contact Details</h2>
      <div className="mb-6">
        <h3 className="subsection-title">Registrant Contact</h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                {CONTACT_ITEMS.map((item) => (
                  <th key={`header-${item.key}`} className="cell-header">
                    {item.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {formattedData.map((item) => (
                  <td key={`value-${item.key}`} className="cell-value">
                    {item.value}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ContactDetailsTable;


