
import { Controller, Post, Body, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;
import { RunInflationAdjustmentDto } from '@virteex/accounting/shared/domain';
import { InflationAdjustmentService } from './inflation-adjustment.service';
import { HasPermission } from '../../../../../../apps/backend/api/src/app/auth/decorators/permissions.decorator';
import { PERMISSIONS } from '../../../../../../apps/backend/api/src/app/shared/permissions';

@Controller('accounting/inflation-adjustment')
@UseGuards(JwtAuthGuard)
export class InflationAdjustmentController {
  constructor(private readonly adjustmentService: InflationAdjustmentService) {}

  @Post('run')
  @HttpCode(HttpStatus.OK)
  @HasPermission(PERMISSIONS.ACCOUNTING_RUN_INFLATION_ADJUSTMENT)
  async run(@Body() dto: RunInflationAdjustmentDto, @CurrentUser() user: AuthenticatedUser) {
    await this.adjustmentService.runAdjustment(dto.year, dto.month, user.organizationId);
    return { message: 'Proceso de ajuste por inflación ejecutado exitosamente.' };
  }
}