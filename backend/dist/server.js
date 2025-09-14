"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const whois_1 = __importDefault(require("./routes/whois"));
class Server {
    constructor() {
        this.app = (0, express_1.default)();
        this.port = parseInt(process.env['PORT'] || '3001', 10);
        this.setupMiddleware();
        this.setupRoutes();
    }
    setupMiddleware() {
        this.app.use(express_1.default.json());
        this.app.use(express_1.default.urlencoded({ extended: true }));
        this.app.use((0, cors_1.default)());
    }
    setupRoutes() {
        this.app.use('/api', whois_1.default);
        this.app.get('/health', (_req, res) => {
            res.json({ status: 'OK', timestamp: new Date().toISOString() });
        });
    }
    start() {
        this.app.listen(this.port, () => {
            console.log(`🚀 Server running at http://localhost:${this.port}`);
            console.log(`📊 Health check: http://localhost:${this.port}/health`);
        });
    }
}
const server = new Server();
server.start();
//# sourceMappingURL=server.js.map