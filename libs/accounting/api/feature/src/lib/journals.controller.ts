
import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;
import { JournalsService } from './journals.service';
import { CreateJournalDto } from '@virteex/accounting/shared/domain';

@Controller('journals')
@UseGuards(JwtAuthGuard)
export class JournalsController {
  constructor(private readonly journalsService: JournalsService) {}

  @Post()
  create(@Body() createJournalDto: CreateJournalDto, @CurrentUser() user: AuthenticatedUser) {
    return this.journalsService.create(createJournalDto, user.organizationId);
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.journalsService.findAll(user.organizationId);
  }
}