
/* SmartStage-Quartz-27 */

import {
  Injectable,
  NotFoundException
} from '@nestjs/common'

import { PrismaService } from '../prisma/prisma.service'
import { Prisma } from '@prisma/client'

@Injectable()
export class StagesService {

  constructor(private prisma: PrismaService) {}

  // Afficher toutes les offres
  findAll() {
    return this.prisma.stage.findMany()
  }

  // Afficher une offre par ID
  async findOne(id: number) {
    const stage = await this.prisma.stage.findUnique({
      where: { id }
    })

    if (!stage) {
      throw new NotFoundException('Stage introuvable')
    }

    return stage
  }

  // Filtrer les offres par ville
findByVille(ville: string) {
  return this.prisma.stage.findMany({
    where: {
      ville: ville
    }
  })
}

  // Ajouter une offre
  create(data: Prisma.StageCreateInput) {
    return this.prisma.stage.create({
      data
    })
  }

  // Modifier une offre
  async update(
    id: number,
    data: Prisma.StageUpdateInput
  ) {
    await this.findOne(id)

    return this.prisma.stage.update({
      where: { id },
      data
    })
  }

  // Supprimer une offre
  async remove(id: number) {
    await this.findOne(id)

    return this.prisma.stage.delete({
      where: { id }
    })
  }
}
