import { Module } from '@nestjs/common';
import { CellphonePartService } from './cellphone-part.service.js';
import { CellphonePartController } from './cellphone-part.controller.js';

@Module({
  controllers: [CellphonePartController],
  providers: [CellphonePartService],
})
export class CellphonePartModule {}
