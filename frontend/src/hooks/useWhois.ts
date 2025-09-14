import { useCallback, useState, useRef } from 'react';

export interface DomainInfo {
  readonly domain: string;
  readonly registrar: string;
  readonly createdAt: string;
  readonly expiresAt: string;
  readonly domainAgeDays: number;
  readonly nameServers: string;
}

export interface ContactInfo {
  readonly registrant: string;
  readonly technicalContact: string;
  readonly administrativeContact: string;
  readonly email: string;
}

export type InfoType = 'domain' | 'contact' | 'both';

interface ApiResponse {
  readonly domainInfo?: DomainInfo;
  readonly contactInfo?: ContactInfo;
  readonly error?: string;
}

interface UseWhoisReturn {
  readonly isLoading: boolean;
  readonly domainInfo: DomainInfo | null;
  readonly contactInfo: ContactInfo | null;
  readonly error: string | null;
  readonly lookup: (domainName: string, infoType: InfoType) => Promise<void>;
  readonly clearResults: () => void;
}

export default function useWhois(): UseWhoisReturn {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [domainInfo, setDomainInfo] = useState<DomainInfo | null>(null);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const clearResults = useCallback((): void => {
    setDomainInfo(null);
    setContactInfo(null);
    setError(null);
  }, []);

  const lookup = useCallback(async (domainName: string, infoType: InfoType): Promise<void> => {
    if (!domainName?.trim()) {
      setError('Domain name is required');
      return;
    }

    // Cancel previous request if it exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();

    setIsLoading(true);
    setError(null);

    try {
      const baseUrl = process.env['REACT_APP_API_URL'] ?? 'http://localhost:3001';
      const url = `${baseUrl}/api/whois?name=${encodeURIComponent(domainName)}&type=${encodeURIComponent(infoType)}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
      }

      const data = await response.json() as ApiResponse;

      if (data.error) {
        throw new Error(data.error);
      }

      setDomainInfo(data.domainInfo ?? null);
      setContactInfo(data.contactInfo ?? null);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        // Request was cancelled, don't update state
        return;
      }

      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setDomainInfo(null);
      setContactInfo(null);
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, []);

  return {
    isLoading,
    domainInfo,
    contactInfo,
    error,
    lookup,
    clearResults
  };
}


