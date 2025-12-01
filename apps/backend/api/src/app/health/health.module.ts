
import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { AccountingFeatureModule } from '@virteex/accounting/api/feature';

@Module({
  imports: [AccountingFeatureModule],
  controllers: [HealthController],
})
export class HealthModule {}