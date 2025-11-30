
import { Controller, Post, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator, Body, UseGuards, Get } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CoaImportService } from './coa-import.service';

import { ConfirmCoaImportDto, PreviewCoaImportDto } from '@virteex/accounting/shared/domain';
import { JwtAuthGuard } from '@virteex/shared/util-auth';
import { CurrentUser } from '@virteex/shared/util-auth';
import { AuthenticatedUser } from '@virteex/shared/util-auth';;

@Controller('chart-of-accounts/import')
@UseGuards(JwtAuthGuard)
export class CoaImportController {
  constructor(private readonly coaImportService: CoaImportService) {}

  @Get('template')
  getTemplate() {
    return this.coaImportService.getImportTemplate();
  }
  
  @Post('preview')
  @UseInterceptors(FileInterceptor('file'))
  previewImport(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }),
          new FileTypeValidator({ fileType: /(text\/csv|spreadsheetml\.sheet)/ }),
        ],
      }),
    ) file: Express.Multer.File,
    @Body() dto: PreviewCoaImportDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.coaImportService.preview(file, dto.columnMapping, user.organizationId, user.id);
  }

  @Post('confirm')
  confirmImport(
    @Body() dto: ConfirmCoaImportDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.coaImportService.confirm(dto.batchId, user.organizationId, user.id);
  }
}

