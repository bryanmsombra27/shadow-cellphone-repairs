import { Module } from '@nestjs/common';
import { ProblemnameService } from './problemname.service.js';
import { ProblemnameController } from './problemname.controller.js';

@Module({
  controllers: [ProblemnameController],
  providers: [ProblemnameService],
})
export class ProblemnameModule {}
