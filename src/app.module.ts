import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";

import { UsersController } from "./users.controller";
import { ModelModule } from './model/model.module.js';
import { BrandModule } from './brand/brand.module.js';

@Module({
  imports: [ModelModule, BrandModule],
  controllers: [AppController, UsersController],
  providers: [],
})
export class AppModule {}
