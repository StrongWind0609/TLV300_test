import { Router, Request, Response } from 'express';
import fetch from 'node-fetch';

interface WhoisApiResponse {
    WhoisRecord: {
        domainName: string;
        registrarName: string;
        registryData: {
            createdDate: string;
            expiresDate: string;
        };
        estimatedDomainAge: number;
        nameServers: {
            hostNames: string[];
        };
        registrant: {
            organization: string;
        };
        technicalContact: {
            country: string;
        };
        administrativeContactName: string;
        contactEmail: string;
    };
}

interface DomainInfo {
    domain: string;
    registrar: string;
    createdAt: string;
    expiresAt: string;
    domainAgeDays: number;
    nameServers: string;
}

interface ContactInfo {
    registrant: string;
    technicalContact: string;
    administrativeContact: string;
    email: string;
}

interface ApiResponse {
    domainInfo?: DomainInfo;
    contactInfo?: ContactInfo;
    error?: string;
}

class WhoisService {
    private readonly apiKey: string;
    private readonly apiUrl: string;

    constructor() {
        this.apiKey = process.env['WHOIS_API_KEY'] || '';
        this.apiUrl = process.env['WHOIS_API_URL'] || 'https://www.whoisxmlapi.com/whoisserver/WhoisService';
    }

    private validateDomain(domain: string): boolean {
        const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
        return domainRegex.test(domain);
    }

    private formatNameServers(hostNames: string[]): string {
        const hostnames = hostNames.join(',');
        return hostnames.length > 25 ? hostnames.slice(0, 25) + '...' : hostnames;
    }

    private extractDomainInfo(data: WhoisApiResponse): DomainInfo {
        const { WhoisRecord } = data;

        return {
            domain: WhoisRecord.domainName,
            registrar: WhoisRecord.registrarName,
            createdAt: WhoisRecord.registryData.createdDate,
            expiresAt: WhoisRecord.registryData.expiresDate,
            domainAgeDays: WhoisRecord.estimatedDomainAge,
            nameServers: this.formatNameServers(WhoisRecord.nameServers.hostNames)
        };
    }

    private extractContactInfo(data: WhoisApiResponse): ContactInfo {
        const { WhoisRecord } = data;

        return {
            registrant: WhoisRecord.registrant.organization,
            technicalContact: WhoisRecord.technicalContact.country,
            administrativeContact: WhoisRecord.administrativeContactName,
            email: WhoisRecord.contactEmail
        };
    }

    public async lookupDomain(domain: string, infoType: 'domain' | 'contact' | 'both'): Promise<ApiResponse> {
        if (!this.validateDomain(domain)) {
            return { error: 'Invalid domain format' };
        }

        if (!this.apiKey) {
            return { error: 'WHOIS API key not configured' };
        }

        try {
            const url = `${this.apiUrl}?apiKey=${this.apiKey}&outputFormat=JSON&domainName=${domain}`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`WHOIS API error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json() as WhoisApiResponse;
            const result: ApiResponse = {};

            if (infoType === 'domain' || infoType === 'both') {
                result.domainInfo = this.extractDomainInfo(data);
            }

            if (infoType === 'contact' || infoType === 'both') {
                result.contactInfo = this.extractContactInfo(data);
            }

            return result;
        } catch (error) {
            console.error('Error fetching domain info:', error);
            return {
                error: error instanceof Error ? error.message : 'Failed to fetch domain information'
            };
        }
    }
}

const router = Router();
const whoisService = new WhoisService();

router.get('/whois', async (req: Request, res: Response): Promise<void> => {
    const { name: domain, type } = req.query;

    if (!domain || typeof domain !== 'string') {
        res.status(400).json({ error: 'Domain name is required' });
        return;
    }

    const infoType = (type as 'domain' | 'contact' | 'both') || 'domain';
    const result = await whoisService.lookupDomain(domain, infoType);

    if (result.error) {
        res.status(500).json(result);
        return;
    }

    res.json(result);
});

export default router;
