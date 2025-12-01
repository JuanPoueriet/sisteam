import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { User } from '../users/entities/user.entity/user.entity';
import { CasesService } from './cases.service';

@Controller('cases')
@UseGuards(JwtAuthGuard)
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.casesService.findAll(user.organizationId);
  }
}