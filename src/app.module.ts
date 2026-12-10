import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";

import { UsersController } from "./users.controller";
import { ModelModule } from './model/model.module.js';
import { BrandModule } from './brand/brand.module.js';
import { ProblemnameModule } from './problemname/problemname.module.js';
import { CellphoneModule } from './cellphone/cellphone.module.js';
import { ProblemModule } from './problem/problem.module.js';
import { FixModule } from './fix/fix.module.js';
import { CellphoneorderModule } from './cellphoneorder/cellphoneorder.module.js';
import { TutorialModule } from './tutorial/tutorial.module.js';
import { CellphonePartModule } from './cellphone-part/cellphone-part.module.js';

@Module({
  imports: [ModelModule, BrandModule, ProblemnameModule, CellphoneModule, ProblemModule, FixModule, CellphoneorderModule, TutorialModule, CellphonePartModule],
  controllers: [AppController, UsersController],
  providers: [],
})
export class AppModule {}
