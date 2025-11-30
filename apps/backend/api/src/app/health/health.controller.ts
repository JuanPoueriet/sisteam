
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { BalanceUpdateService } from '@virteex/accounting/api/feature';

@Controller('health')
export class HealthController {
  constructor(private readonly balanceUpdateService: BalanceUpdateService) {}

  @Get('queues')
  @UseGuards(JwtAuthGuard)
  async getQueueHealth() {
    return this.balanceUpdateService.getQueueStatus();
  }
}