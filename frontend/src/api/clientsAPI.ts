import http from "../http";
import type { IClient } from "../types/client";

class ClientsAPI {
  async getAllClients(): Promise<IClient[]> {
    const response = await http.get<IClient[]>("/clients/all");
    return response.data;
  }
}

export default new ClientsAPI();
