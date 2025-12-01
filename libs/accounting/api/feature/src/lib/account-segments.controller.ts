
import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;
import { AccountSegmentsService } from './account-segments.service';
import { ConfigureAccountSegmentsDto } from '@virteex/accounting/shared/domain';

@Controller('chart-of-accounts/segment-definitions')
@UseGuards(JwtAuthGuard)
export class AccountSegmentsController {
  constructor(private readonly segmentsService: AccountSegmentsService) {}

  @Get()
  getDefinitions(@CurrentUser() user: AuthenticatedUser) {
    return this.segmentsService.findByOrg(user.organizationId);
  }

  @Post()
  configureSegments(@Body() dto: ConfigureAccountSegmentsDto, @CurrentUser() user: AuthenticatedUser) {
    return this.segmentsService.configure(dto, user.organizationId);
  }
}