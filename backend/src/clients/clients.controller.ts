import { Controller, Get } from "@nestjs/common";

import { Client } from "./models/client.model";
import { ClientsService } from "./clients.service";

@Controller()
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get("all")
  async getAllClients(): Promise<Client[]> {
    return await this.clientsService.getAllClients();
  }
}
