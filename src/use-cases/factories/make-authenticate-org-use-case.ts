import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository'

import { AuthenticateOrgUseCase } from '../authenticate-org'

export function makeAuthenticateOrgUseCase() {
  return new AuthenticateOrgUseCase(new PrismaOrgsRepository())
}
