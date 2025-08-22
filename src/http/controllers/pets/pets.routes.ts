import { FastifyInstance } from 'fastify'

import { createPetController } from '@/http/controllers/pets/create-pet'

export async function petsRoutes(app: FastifyInstance) {
  app.post('/orgs/pets', createPetController)
}
