
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { CurrenciesService } from './currencies.service';
import { CurrenciesController } from './currencies.controller';
import { Currency } from './entities/currency.entity';
import { ExchangeRate } from './entities/exchange-rate.entity';
import { ExchangeRatesService } from './exchange-rates.service';
import { ExchangeRatesController } from './exchange-rates.controller';
import { CurrencyRevaluationService } from '../batch-processes/currency-revaluation.service';
import { Account } from '@virteex/accounting/api/domain';
import { OrganizationSettings } from '../organizations/entities/organization-settings.entity';
import { Journal } from '@virteex/accounting/api/domain';
import { AccountingFeatureModule } from '@virteex/accounting/api/feature';

import { AccountBalance } from '@virteex/accounting/api/domain';


@Module({
  imports: [
    TypeOrmModule.forFeature([
      Currency,
      ExchangeRate,
      Account,
      OrganizationSettings,
      Journal,
      AccountBalance,
    ]),
    HttpModule,
    forwardRef(() => AccountingFeatureModule),
  ],
  controllers: [CurrenciesController, ExchangeRatesController],
  providers: [
    CurrenciesService,
    ExchangeRatesService,
    CurrencyRevaluationService,
  ],
  exports: [CurrencyRevaluationService],
})
export class CurrenciesModule {}