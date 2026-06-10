const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json'); // Você deve gerar este arquivo manualmente ou com um script JSDoc/Swagger

module.exports = (app) => {
    // Configura a rota /api-docs
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};