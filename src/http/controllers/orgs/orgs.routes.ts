import { FastifyInstance } from 'fastify'

import { authenticateOrgController } from './authenticate-org'
import { createOrgController } from './create-org'
import { fetchNearbyOrgsController } from './fetch-nearby-orgs'

export async function orgsRoutes(app: FastifyInstance) {
  app.post('/orgs', createOrgController)
  app.post('/orgs/authenticate', authenticateOrgController)
  app.get('/orgs/nearby', fetchNearbyOrgsController)
}
