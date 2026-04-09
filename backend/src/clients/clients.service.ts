import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";

import { Client } from "./models/client.model";

@Injectable()
export class ClientsService {
  constructor(
    @InjectModel(Client)
    private readonly clientModel: typeof Client,
  ) {}

  async getAllClients(): Promise<Client[]> {
    return await this.clientModel.findAll();
  }
}
