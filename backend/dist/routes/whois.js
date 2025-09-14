"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_fetch_1 = __importDefault(require("node-fetch"));
class WhoisService {
    constructor() {
        this.apiKey = process.env['WHOIS_API_KEY'] || '';
        this.apiUrl = process.env['WHOIS_API_URL'] || 'https://www.whoisxmlapi.com/whoisserver/WhoisService';
    }
    validateDomain(domain) {
        const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
        return domainRegex.test(domain);
    }
    formatNameServers(hostNames) {
        const hostnames = hostNames.join(',');
        return hostnames.length > 25 ? hostnames.slice(0, 25) + '...' : hostnames;
    }
    extractDomainInfo(data) {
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
    extractContactInfo(data) {
        const { WhoisRecord } = data;
        return {
            registrant: WhoisRecord.registrant.organization,
            technicalContact: WhoisRecord.technicalContact.country,
            administrativeContact: WhoisRecord.administrativeContactName,
            email: WhoisRecord.contactEmail
        };
    }
    async lookupDomain(domain, infoType) {
        if (!this.validateDomain(domain)) {
            return { error: 'Invalid domain format' };
        }
        if (!this.apiKey) {
            return { error: 'WHOIS API key not configured' };
        }
        try {
            const url = `${this.apiUrl}?apiKey=${this.apiKey}&outputFormat=JSON&domainName=${domain}`;
            const response = await (0, node_fetch_1.default)(url);
            if (!response.ok) {
                throw new Error(`WHOIS API error: ${response.status} ${response.statusText}`);
            }
            const data = await response.json();
            const result = {};
            if (infoType === 'domain' || infoType === 'both') {
                result.domainInfo = this.extractDomainInfo(data);
            }
            if (infoType === 'contact' || infoType === 'both') {
                result.contactInfo = this.extractContactInfo(data);
            }
            return result;
        }
        catch (error) {
            console.error('Error fetching domain info:', error);
            return {
                error: error instanceof Error ? error.message : 'Failed to fetch domain information'
            };
        }
    }
}
const router = (0, express_1.Router)();
const whoisService = new WhoisService();
router.get('/whois', async (req, res) => {
    const { name: domain, type } = req.query;
    if (!domain || typeof domain !== 'string') {
        res.status(400).json({ error: 'Domain name is required' });
        return;
    }
    const infoType = type || 'domain';
    const result = await whoisService.lookupDomain(domain, infoType);
    if (result.error) {
        res.status(500).json(result);
        return;
    }
    res.json(result);
});
exports.default = router;
//# sourceMappingURL=whois.js.map