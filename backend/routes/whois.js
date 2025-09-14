const express = require("express");
const router = express.Router();

const WHOIS_API_KEY = process.env.WHOIS_API_KEY ?? "";
const WHOIS_API_URL = process.env.WHOIS_API_URL ?? "https://www.whoisxmlapi.com/whoisserver/WhoisService";

router.get("/whois", async (req, res) => {

    const domain = req.query.name;
    if (!domain) return res.status(400).json({ error: "Domain name is required" });
  
    const url = `${WHOIS_API_URL}?apiKey=${WHOIS_API_KEY}&outputFormat=JSON&domainName=${domain}`;
  
    try {
      const response = await fetch(url);
      const data = await response.json();
  
      const hostnames = data.WhoisRecord.nameServers.hostNames.join(',');
      const domainInfo = {
        domain: data.WhoisRecord.domainName,
        registrar: data.WhoisRecord.registrarName,
        createdAt: data.WhoisRecord.registryData.createdDate,
        expiresAt: data.WhoisRecord.registryData.expiresDate,
        domainAgeDays: data.WhoisRecord.estimatedDomainAge,
        nameServers: hostnames.length > 25 ? hostnames.slice(0, 25) + '...' : hostnames
      };
      
      const contactInfo = {
        registrant: data.WhoisRecord.registrant.organization,
        technicalContact: data.WhoisRecord.technicalContact.country,
        administrativeContact: data.WhoisRecord.administrativeContactName,
        email: data.WhoisRecord.contactEmail
      };
  
      if (req.query.type === "domain") return res.json({ domainInfo });
      if (req.query.type === "contact") return res.json({ contactInfo });
  
      res.json({ domainInfo, contactInfo });
  
    } catch (err) {
      console.error("Error fetching domain info:", err);
      res.status(500).json({ error: "Failed to fetch domain info" });
    }
  });
  
  module.exports = router;