# TODO - Trabalhop2 API (completo + testável)

- [ ] 1. Criar/ajustar Mongoose models: CarModel, MotoModel, RoupaModel
- [ ] 2. Completar CRUD completo em: src/routes/carroRoutes.js
- [ ] 3. Completar CRUD completo em: src/routes/motoRoutes.js
- [ ] 4. Completar CRUD completo em: src/routes/roupaRoutes.js
- [ ] 5. Garantir autenticação JWT/roles (admin) e login/register funcionando em src/routes/authRoutes.js e src/services/userService.js
- [ ] 6. Criar CRUD admin de usuários em src/routes/usersRoutes.js + ligar no app
- [ ] 7. Implementar Swagger completo: criar src/swagger.json e garantir /api-docs
- [ ] 8. Implementar Jest + Supertest:
  - [ ] 8.1. jest.config.js
  - [ ] 8.2. tests de integração cobrindo TODOS endpoints (auth, carros, motos, roupas, users)
  - [ ] 8.3. helpers de setup/teardown (limpeza DB)
- [ ] 9. Atualizar package.json para rodar testes (npm test) e scripts necessários
- [ ] 10. Revisar Dockerfile e docker-compose.yml para rodar app via Docker e permitir executar testes
- [ ] 11. Criar README.md com documentação escrita (>= 10 linhas)
- [ ] 12. Validar “fluxo de teste” final: npm test (ou jest) + endpoints via Swagger (ex.: /api-docs) funcionando após docker compose up


