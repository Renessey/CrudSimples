const { app, initializeDatabases } = require('./src/app');

const port = process.env.PORT || 3000;

initializeDatabases()
  .then(() => {
    app.listen(port, () => {
      console.log(`🚀 Servidor iniciado em http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Falha ao iniciar o servidor:', error);
    process.exit(1);
  });
