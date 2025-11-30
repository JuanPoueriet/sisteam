
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;
import { AdjustmentsService } from './adjustments.service';
import { CreateReclassificationEntryDto } from '@virteex/accounting/shared/domain';
import { CreatePeriodEndAdjustmentDto } from '@virteex/accounting/shared/domain';
import { PeriodLockGuard } from '../accounting/guards/period-lock.guard';
import { HasPermission } from '../../../../../../apps/backend/api/src/app/auth/decorators/permissions.decorator';
import { PERMISSIONS } from '../../../../../../apps/backend/api/src/app/shared/permissions';

@Controller('journal-entries/adjustments')
@UseGuards(JwtAuthGuard, PeriodLockGuard)
export class AdjustmentsController {
  constructor(private readonly adjustmentsService: AdjustmentsService) {}

  @Post('reclassify')
  @HasPermission(PERMISSIONS.JOURNAL_ENTRIES_CREATE)
  createReclassification(
    @Body() dto: CreateReclassificationEntryDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.adjustmentsService.createReclassification(
      dto,
      user.organizationId,
    );
  }

  @Post('period-end')
  @HasPermission(PERMISSIONS.JOURNAL_ENTRIES_CREATE)
  createPeriodEndAdjustment(
    @Body() dto: CreatePeriodEndAdjustmentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.adjustmentsService.createPeriodEndAdjustment(
      dto,
      user.organizationId,
    );
  }
}
