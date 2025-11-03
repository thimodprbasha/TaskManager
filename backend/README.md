# NoteTaker Backend API

Backend API server for the NoteTaker application built with Node.js, Express, and TypeScript.

## Features

- TypeScript for type safety
- Express.js web framework
- Structured error handling
- Request logging with Winston
- Environment-based configuration
- Health check endpoint
- Security middleware (Helmet, CORS)

## Prerequisites

- Node.js v20.x or higher
- npm v10.x or higher
- PostgreSQL 15+ (for database)
- Redis 7+ (for caching)

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your configuration values:
   - Database connection string
   - JWT secret
   - AWS credentials (if using S3)
   - Other service credentials

## Development

Start the development server with hot reload:

```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## Building

Build the project for production:

```bash
npm run build
```

The compiled JavaScript will be in the `dist/` directory.

## Running Production

```bash
npm start
```

## Type Checking

Check TypeScript types without building:

```bash
npm run type-check
```

## Project Structure

```
src/
├── config/          # Configuration files (env, logger)
├── controllers/     # Route controllers
├── middleware/      # Express middleware
├── models/          # Data models
├── routes/          # API routes
├── services/        # Business logic services
├── utils/           # Utility functions
└── index.ts         # Application entry point
```

## API Endpoints

### Health Check
- `GET /health` - Server health check

### API Base
- `GET /api/v1` - API version info

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production server
- `npm run type-check` - Check TypeScript types
- `npm run clean` - Remove build directory

## Environment Variables

See `.env.example` for all available environment variables.

## License

ISC
