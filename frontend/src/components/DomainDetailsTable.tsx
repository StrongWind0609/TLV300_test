import React, { useMemo } from 'react';
import { DomainInfo } from '../hooks/useWhois';

interface DomainItem {
  readonly name: string;
  readonly key: keyof DomainInfo;
  readonly formatter?: (value: unknown) => string;
}

const DOMAIN_ITEMS: readonly DomainItem[] = [
  { name: 'Domain', key: 'domain' },
  { name: 'Registrar', key: 'registrar' },
  {
    name: 'Created At',
    key: 'createdAt',
    formatter: (value) => value ? new Date(value as string).toLocaleDateString() : 'N/A'
  },
  {
    name: 'Expires At',
    key: 'expiresAt',
    formatter: (value) => value ? new Date(value as string).toLocaleDateString() : 'N/A'
  },
  {
    name: 'Domain Age (days)',
    key: 'domainAgeDays',
    formatter: (value) => value ? `${value} days` : 'N/A'
  },
  { name: 'Name Servers', key: 'nameServers' },
] as const;

interface DomainDetailsTableProps {
  readonly data: DomainInfo;
}

const DomainDetailsTable: React.FC<DomainDetailsTableProps> = ({ data }) => {
  const formattedData = useMemo(() => {
    return DOMAIN_ITEMS.map(item => ({
      ...item,
      value: item.formatter ? item.formatter(data[item.key]) : String(data[item.key] ?? 'N/A')
    }));
  }, [data]);

  return (
    <div className="card">
      <h2 className="section-title">Domain Details</h2>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              {DOMAIN_ITEMS.map((item) => (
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
  );
};

export default DomainDetailsTable;


