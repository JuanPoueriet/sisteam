
import { Controller, Post, Body, UseGuards, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;
import { LedgerMappingService } from './ledger-mapping.service';
import { CreateOrUpdateLedgerMapDto } from '@virteex/accounting/shared/domain';

@Controller('accounting/ledger-mappings')
@UseGuards(JwtAuthGuard)
export class LedgerMappingController {
  constructor(private readonly mappingService: LedgerMappingService) {}

  @Get(':sourceLedgerId/:targetLedgerId')
  getMap(
    @Param('sourceLedgerId', ParseUUIDPipe) sourceLedgerId: string,
    @Param('targetLedgerId', ParseUUIDPipe) targetLedgerId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.mappingService.getMapForLedgerPair(
      sourceLedgerId,
      targetLedgerId,
      user.organizationId,
    );
  }

  @Post()
  createOrUpdateMap(
    @Body() dto: CreateOrUpdateLedgerMapDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.mappingService.createOrUpdateMap(dto, user.organizationId);
  }
}