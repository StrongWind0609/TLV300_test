import 'dotenv/config';
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import whoisRouter from './routes/whois';

class Server {
    private app: Application;
    private readonly port: number;

    constructor() {
        this.app = express();
        this.port = parseInt(process.env['PORT'] || '3001', 10);
        this.setupMiddleware();
        this.setupRoutes();
    }

    private setupMiddleware(): void {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use(cors());
    }

    private setupRoutes(): void {
        this.app.use('/api', whoisRouter);

        // Health check endpoint
        this.app.get('/health', (_req: Request, res: Response) => {
            res.json({ status: 'OK', timestamp: new Date().toISOString() });
        });
    }

    public start(): void {
        this.app.listen(this.port, () => {
            console.log(`🚀 Server running at http://localhost:${this.port}`);
            console.log(`📊 Health check: http://localhost:${this.port}/health`);
        });
    }
}

const server = new Server();
server.start();
