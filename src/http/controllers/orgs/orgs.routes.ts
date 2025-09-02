import { FastifyInstance } from 'fastify'

import { authenticateOrgController } from './authenticate-org'
import { createOrgController } from './create-org'

export async function orgsRoutes(app: FastifyInstance) {
  app.post('/orgs', createOrgController)
  app.post('/orgs/authenticate', authenticateOrgController)
}
