
import { Controller, Get, Param, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { ChartOfAccountsService } from './chart-of-accounts.service';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;

@Controller('chart-of-accounts/:accountId/history')
@UseGuards(JwtAuthGuard)
export class AccountHistoryController {
  constructor(private readonly chartOfAccountsService: ChartOfAccountsService) {}

  @Get()
  findAccountHistory(
    @Param('accountId', ParseUUIDPipe) accountId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.chartOfAccountsService.getAccountHistory(accountId, user.organizationId);
  }
}