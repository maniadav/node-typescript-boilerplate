# Node.js Backend Boilerplate

A minimal yet robust Node.js and TypeScript backend boilerplate with Express.js.

## ⚡ Quick Start

```bash
# Clone and install
git clone <your-repo-url>
cd node-backend-boilerplate
npm install

# Copy environment variables
cp .env.example .env

# Start development
npm run dev

# Run tests
npm test
```

## 🏗️ Project Structure

```
src/
├── config/          # App configuration
├── controllers/     # Request handlers  
├── middleware/      # Express middleware
├── routes/          # API routes
├── utils/           # Utilities & helpers
├── app.ts           # Express app setup
└── server.ts        # Entry point
```

## 📡 Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check  
- `GET /health/ready` - Readiness probe
- `GET /api/v1` - API status
- `GET /api/v1/test` - Test endpoint
- `POST /api/v1/test` - Test POST endpoint

## � Latest Packages

**Updated Nov 2025 with latest packages:**

- **TypeScript 5.6+** - Latest TypeScript with modern ES2022 target
- **Node.js 20+** - Latest LTS Node.js support
- **Express 4.19+** - Latest Express.js
- **Jest 29.7+** - Latest testing framework
- **ESLint 9+** - Modern flat config format
- **Winston 3.15+** - Latest logging library
- All dependencies updated to latest stable versions

## �🔧 Built With

- **TypeScript** - Type safety
- **Express.js** - Web framework
- **Winston** - Logging
- **Jest** - Testing
- **Helmet** - Security headers
- **CORS** - Cross-origin support
- **Rate limiting** - DDoS protection

## � Scripts

```bash
npm run dev          # Development server
npm run build        # Build for production  
npm start            # Start production server
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
npm run lint         # Lint code
npm run format       # Format code
```

## ⚙️ Configuration

Set these environment variables in `.env`:

```bash
NODE_ENV=development
PORT=3000
API_PREFIX=/api/v1
LOG_LEVEL=info
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 🔨 Customization

### Adding Routes
1. Create controller in `src/controllers/`
2. Create route in `src/routes/` 
3. Import route in `src/app.ts`

### Adding Middleware
1. Create middleware in `src/middleware/`
2. Add to middleware stack in `src/app.ts`

### Error Handling
- Use `AppError` class for custom errors
- Errors automatically logged and formatted
- Stack traces shown only in development

## 📦 Deployment

```bash
# Build for production
npm run build

# Start production server  
npm start
```

Built-in features:
- Environment-based configuration
- Graceful shutdown handling
- Comprehensive error handling
- Security headers and CORS
- Request rate limiting
- Health checks for monitoring

## 🚀 Future Updates

To keep this boilerplate current:

```bash
# Check for outdated packages
npm outdated

# Update packages (check for breaking changes first)
npm update

# Update major versions manually
npm install package@latest

# Update TypeScript and Node.js types
npm install -D typescript@latest @types/node@latest
```

**Migration Notes:**
- TypeScript 5.6+ uses ES2022 target for modern JS features
- Node.js 20+ required for latest security and performance
- ESLint uses flat config format (eslint.config.js)
- All packages pinned to specific major versions for stability

## 📄 License

MIT