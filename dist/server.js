"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const app_1 = __importDefault(require("./app"));
const database_1 = require("./config/database");
const logger_1 = require("./config/logger");
const redis_1 = __importDefault(require("./config/redis"));
const PORT = parseInt(process.env.PORT || '3000', 10);
const startServer = async () => {
    try {
        await (0, database_1.testConnection)();
        await redis_1.default.ping();
        const server = app_1.default.listen(PORT, '0.0.0.0', () => {
            logger_1.logger.info(`Server running on port ${PORT}`);
        });
        const shutdown = async () => {
            logger_1.logger.info('Shutting down gracefully...');
            server.close(() => {
                logger_1.logger.info('HTTP server closed');
                process.exit(0);
            });
        };
        process.on('SIGTERM', shutdown);
        process.on('SIGINT', shutdown);
    }
    catch (error) {
        logger_1.logger.error('Failed to start server:', error);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=server.js.map