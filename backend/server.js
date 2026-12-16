const app = require('./src/app');
const env = require('./src/config/env');
const seedAdmin = require('./src/startup/seedAdmin');

async function start() {
  await seedAdmin();
  app.listen(env.port, () => {
    console.log(`Bike Store API ejecutándose en http://localhost:${env.port}`);
  });
}

start().catch((err) => {
  console.error('No se pudo iniciar el servidor:', err.message);
  process.exit(1);
});
