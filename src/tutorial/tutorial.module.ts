import { Module } from '@nestjs/common';
import { TutorialService } from './tutorial.service.js';
import { TutorialController } from './tutorial.controller.js';

@Module({
  controllers: [TutorialController],
  providers: [TutorialService],
})
export class TutorialModule {}
