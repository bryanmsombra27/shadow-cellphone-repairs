import { Module } from '@nestjs/common';
import { FixService } from './fix.service.js';
import { FixController } from './fix.controller.js';

@Module({
  controllers: [FixController],
  providers: [FixService],
})
export class FixModule {}
