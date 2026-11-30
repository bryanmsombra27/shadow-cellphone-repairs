import { Module } from '@nestjs/common';
import { ModelService } from './model.service.js';
import { ModelController } from './model.controller.js';

@Module({
  controllers: [ModelController],
  providers: [ModelService],
})
export class ModelModule {}
