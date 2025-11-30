
import { Injectable, BadRequestException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { JournalEntriesService } from '@virteex/accounting/api/feature';
import { BankTransfer } from './entities/bank-transfer.entity';
import { CreateBankTransferDto } from './dto/create-bank-transfer.dto';
import { Journal } from '@virteex/accounting/api/domain';
import { Ledger } from '@virteex/accounting/api/domain';
import { CreateJournalEntryDto } from '@virteex/accounting/shared/domain';

@Injectable()
export class TreasuryService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly journalEntriesService: JournalEntriesService,
  ) {}

  async createBankTransfer(dto: CreateBankTransferDto, organizationId: string): Promise<BankTransfer> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      if (dto.fromAccountId === dto.toAccountId) {
        throw new BadRequestException('Las cuentas de origen y destino no pueden ser la misma.');
      }
      
      const defaultLedger = await queryRunner.manager.findOneBy(Ledger, { organizationId, isDefault: true });
      if (!defaultLedger) {
        throw new BadRequestException('No se ha configurado un libro contable por defecto para la organización.');
      }

      const bankJournal = await queryRunner.manager.findOneBy(Journal, { organizationId, code: 'BANCOS' });
      if (!bankJournal) {
          throw new BadRequestException('Diario de Bancos (BANCOS) no encontrado.');
      }

      const transfer = queryRunner.manager.create(BankTransfer, {
        ...dto,
        organizationId,
      });
      const savedTransfer = await queryRunner.manager.save(transfer);
      
      const entryDto: CreateJournalEntryDto = {
        date: transfer.date.toISOString(),
        description: `Transferencia bancaria: ${transfer.description}`,
        journalId: bankJournal.id,
        lines: [
          { 
            accountId: transfer.toAccountId, 
            debit: transfer.amount, 
            credit: 0, 
            description: `Desde cta. ref #${transfer.reference}`,
            valuations: [{
              ledgerId: defaultLedger.id,
              debit: transfer.amount,
              credit: 0
            }]
          },
          { 
            accountId: transfer.fromAccountId, 
            debit: 0, 
            credit: transfer.amount, 
            description: `Hacia cta. ref #${transfer.reference}`,
            valuations: [{
              ledgerId: defaultLedger.id,
              debit: 0,
              credit: transfer.amount
            }]
          },
        ],
      };
      
      await this.journalEntriesService.createWithQueryRunner(queryRunner, entryDto, organizationId);

      await queryRunner.commitTransaction();
      return savedTransfer;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}