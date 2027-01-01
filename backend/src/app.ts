import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { ENV } from './config/env';
import { apiRateLimiter } from './middleware/rateLimiter.middleware';
import { errorHandler } from './middleware/error.middleware';
import { swaggerSpec } from './docs/swagger';
import apiRouter from './routes';
import { connectDB } from './config/db';

export const createApp = (): Application => {
  const app = express();

  // Security Middleware
  app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
  }));

  // CORS Configuration
  app.use(
    cors({
      origin: [
        ...(ENV.NODE_ENV === 'production'
          ? ['https://crm-nexusfrontend.vercel.app']
          : [ENV.FRONTEND_URL.replace(/\/$/, '')]),
        ...(ENV.NODE_ENV === 'development'
          ? ['http://localhost:3000', 'http://127.0.0.1:3000']
          : [])
      ],
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      optionsSuccessStatus: 204
    })
  );

  // Performance & Logging
  app.use(compression());
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  app.use('/api/v1', async (req, res, next) => {
    const missingConfig: string[] = [];
    if (!ENV.MONGODB_URI) missingConfig.push('MONGODB_URI');
    if (ENV.JWT_SECRET.length < 32) missingConfig.push('JWT_SECRET (must be at least 32 characters)');
    if (ENV.JWT_REFRESH_SECRET.length < 32) {
      missingConfig.push('JWT_REFRESH_SECRET (must be at least 32 characters)');
    }

    if (missingConfig.length) {
      console.error('[Config] Missing required production environment variables:', missingConfig.join(', '));
      return res.status(503).json({
        success: false,
        message: 'Service is not fully configured'
      });
    }

    try {
      await connectDB();
      next();
    } catch (error) {
      console.error('[MongoDB] API request unavailable because the database connection failed:', error);
      res.status(503).json({
        success: false,
        message: 'Database is temporarily unavailable'
      });
    }
  });

  if (ENV.NODE_ENV === 'development') {
    app.use(morgan('dev'));
  } else {
    app.use(morgan('combined'));
  }

  // Rate Limiting on API endpoints
  app.use('/api', apiRateLimiter);

  // Interactive Swagger API Documentation
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'Nexus CRM API Docs',
    customCss: '.swagger-ui .topbar { background-color: #1e293b; }'
  }));

  // Mount API V1
  app.use('/api/v1', apiRouter);

  app.get('/', (_req, res) => {
    res.status(200).json({
      success: true,
      service: 'Nexus CRM Backend API',
      api: '/api/v1',
      documentation: '/api-docs',
      health: '/api/v1/health'
    });
  });

  app.get(['/favicon.ico', '/favicon.png'], (_req, res) => {
    res.status(204).end();
  });

  // 404 Route handler
  app.use('*', (req, res) => {
    res.status(404).json({
      success: false,
      message: `Route not found: [${req.method}] ${req.originalUrl}`
    });
  });

  // Centralized Error Handling Middleware
  app.use(errorHandler);

  return app;
};

export const app = createApp();

export default app;
