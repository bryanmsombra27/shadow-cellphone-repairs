import { Controller, Get, Inject } from "@nestjs/common";

@Controller("users")
export class UsersController {
  constructor() {}

  @Get()
  findAll() {
    return "hola";
  }
}
