import app from './app';

const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const MAX_PORT = 3005;

const startServer = (port: number) => {
  const server = app.listen(port)
    .on('listening', () => {
      console.log(`\n🎭 Chiquito API server is running!`);
      console.log(`📍 URL: http://localhost:${port}`);
      console.log(`\nAvailable endpoints:`);
      console.log(`  - GET http://localhost:${port}/api/jokes/random`);
      console.log(`  - GET http://localhost:${port}/api/catchphrases/random`);
      console.log(`  - GET http://localhost:${port}/api/content`);
      console.log(`  - GET http://localhost:${port}/api/content/search?q=<query>`);
      console.log(`  - GET http://localhost:${port}/api/content/:id\n`);
    })
    .on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'EADDRINUSE') {
        if (port < MAX_PORT) {
          console.log(`Port ${port} is in use, trying ${port + 1}...`);
          startServer(port + 1);
        } else {
          console.error(`\n❌ Error: All ports from ${DEFAULT_PORT} to ${MAX_PORT} are in use.`);
          console.error('Please free up a port or specify a different PORT environment variable.\n');
          process.exit(1);
        }
      } else {
        console.error('Server error:', err);
        process.exit(1);
      }
    });
};

startServer(DEFAULT_PORT);

export { app };
