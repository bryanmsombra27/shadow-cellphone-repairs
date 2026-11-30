import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";

import { UsersController } from "./users.controller";
import { ModelModule } from './model/model.module.js';
import { BrandModule } from './brand/brand.module.js';
import { ProblemnameModule } from './problemname/problemname.module.js';

@Module({
  imports: [ModelModule, BrandModule, ProblemnameModule],
  controllers: [AppController, UsersController],
  providers: [],
})
export class AppModule {}
