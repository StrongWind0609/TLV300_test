import React, { useState, useCallback, FormEvent, useEffect } from 'react';
import useWhois, { InfoType } from '../hooks/useWhois';
import DomainDetailsTable from './DomainDetailsTable';
import ContactDetailsTable from './ContactDetailsTable';

const Domain: React.FC = () => {
  const [domainName, setDomainName] = useState<string>('');
  const [infoType, setInfoType] = useState<InfoType>('domain');
  const { isLoading, domainInfo, contactInfo, error, lookup, clearResults } = useWhois();

  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!domainName.trim()) return;
    await lookup(domainName, infoType);
  }, [domainName, infoType, lookup]);

  const handleDomainChange = useCallback((e: React.ChangeEvent<HTMLInputElement>): void => {
    setDomainName(e.target.value);
    if (error) {
      clearResults();
    }
  }, [error, clearResults]);

  const handleInfoTypeChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>): void => {
    setInfoType(e.target.value as InfoType);
  }, []);

  const handleClearResults = useCallback((): void => {
    clearResults();
    setDomainName('');
  }, [clearResults]);

  // Clear results when component unmounts
  useEffect(() => {
    return () => {
      clearResults();
    };
  }, [clearResults]);

  const hasResults = domainInfo || contactInfo;
  const showDomainTable = domainInfo && (infoType === 'domain' || infoType === 'both');
  const showContactTable = contactInfo && (infoType === 'contact' || infoType === 'both');

  return (
    <div className="container">
      <h1 className="title">WHOIS Lookup</h1>

      <form onSubmit={handleSubmit} className="card">
        <div className="form-container">
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="domainName" className="label">
                Domain Name
              </label>
              <input
                type="text"
                id="domainName"
                value={domainName}
                onChange={handleDomainChange}
                placeholder="Enter domain name (e.g., example.com)"
                className="input"
                required
                disabled={isLoading}
                autoComplete="off"
                spellCheck="false"
              />
            </div>

            <div className="form-field">
              <label htmlFor="infoType" className="label">
                Information Type
              </label>
              <select
                id="infoType"
                value={infoType}
                onChange={handleInfoTypeChange}
                className="input"
                disabled={isLoading}
              >
                <option value="domain">Domain Information</option>
                <option value="contact">Contact Information</option>
                <option value="both">Domain & Contact Information</option>
              </select>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={isLoading || !domainName.trim()}
                className="button primary"
              >
                {isLoading ? 'Looking up...' : 'Lookup Domain'}
              </button>

              {hasResults && (
                <button
                  type="button"
                  onClick={handleClearResults}
                  className="button secondary"
                  disabled={isLoading}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </form>

      {error && (
        <div className="card">
          <p className="error">{error}</p>
        </div>
      )}

      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <p className="muted">Looking up domain information...</p>
        </div>
      )}

      {showDomainTable && (
        <DomainDetailsTable data={domainInfo} />
      )}

      {showContactTable && (
        <ContactDetailsTable data={contactInfo} />
      )}
    </div>
  );
};

export default Domain;


