import { Module } from '@nestjs/common';
import { CellphoneService } from './cellphone.service.js';
import { CellphoneController } from './cellphone.controller.js';

@Module({
  controllers: [CellphoneController],
  providers: [CellphoneService],
})
export class CellphoneModule {}
