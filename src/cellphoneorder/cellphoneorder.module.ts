import { Module } from '@nestjs/common';
import { CellphoneorderService } from './cellphoneorder.service.js';
import { CellphoneorderController } from './cellphoneorder.controller.js';

@Module({
  controllers: [CellphoneorderController],
  providers: [CellphoneorderService],
})
export class CellphoneorderModule {}
