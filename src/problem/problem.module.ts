import { Module } from '@nestjs/common';
import { ProblemService } from './problem.service.js';
import { ProblemController } from './problem.controller.js';

@Module({
  controllers: [ProblemController],
  providers: [ProblemService],
})
export class ProblemModule {}
