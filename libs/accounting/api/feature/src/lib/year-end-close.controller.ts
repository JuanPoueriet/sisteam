
import { Controller, Post, Body, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;
import { YearEndCloseService } from './year-end-close.service';
import { YearEndCloseDto } from '@virteex/accounting/shared/domain';

@Controller('accounting/year-end-close')
@UseGuards(JwtAuthGuard)
export class YearEndCloseController {
  constructor(private readonly yearEndCloseService: YearEndCloseService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async closePeriod(
    @Body() closeDto: YearEndCloseDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    const closedYear = await this.yearEndCloseService.closeFiscalYear(
      closeDto,
      user.organizationId,
    );
    return {
      message: `El año fiscal que termina en ${closedYear.endDate.toISOString().split('T')[0]} ha sido cerrado exitosamente.`,
      fiscalYear: closedYear,
    };
  }
}