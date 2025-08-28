import { FastifyInstance } from 'fastify'

import { createPetController } from './create-pet'
import { getPetController } from './get-pet'
import { searchPetsController } from './search-pets'

export async function petsRoutes(app: FastifyInstance) {
  app.post('/orgs/pets', createPetController)
  app.get('/orgs/pets', searchPetsController)
  app.get('/orgs/pets/:id', getPetController)
}
