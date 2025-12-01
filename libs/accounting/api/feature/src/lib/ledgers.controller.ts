
import { Controller, Get, Post, Body, Patch, Param, UseGuards, ParseUUIDPipe, Query } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;
import { LedgersService } from './ledgers.service';
import { Ledger } from '@virteex/accounting/api/domain';

@Controller('accounting/ledgers')
@UseGuards(JwtAuthGuard)
export class LedgersController {
  constructor(private readonly ledgersService: LedgersService) {}

  @Get('general-ledger')
  getGeneralLedger(
    @Query('accountId') accountId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.ledgersService.getGeneralLedger(
      user.organizationId,
      accountId,
      startDate,
      endDate,
    );
  }

  @Post()
  create(@Body() createDto: Partial<Ledger>, @CurrentUser() user: AuthenticatedUser) {
    return this.ledgersService.create(createDto, user.organizationId);
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.ledgersService.findAll(user.organizationId);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.ledgersService.findOne(id, user.organizationId);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateDto: Partial<Ledger>,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.ledgersService.update(id, updateDto, user.organizationId);
  }
}