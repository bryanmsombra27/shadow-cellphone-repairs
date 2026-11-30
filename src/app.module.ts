import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";

import { UsersController } from "./users.controller";
import { ModelModule } from './model/model.module.js';

@Module({
  imports: [ModelModule],
  controllers: [AppController, UsersController],
  providers: [],
})
export class AppModule {}
