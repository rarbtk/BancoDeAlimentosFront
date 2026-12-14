
import { apiRequest } from "./api";

export interface IStock {
  _id: string;
  donationId: string;
  product: string;
  quantityReceived: number;
  quantityAvailable: number;
  expirationDate: string;
  createdAt?: string;
  updatedAt?: string;
}

export const StockService = {

  getAll: async (token: string): Promise<IStock[]> => {
    return apiRequest<IStock[]>(
      "/api/stock",
      { method: "GET" },
      token
    );
  },

  getById: async (
    id: string,
    token: string
  ): Promise<IStock> => {
    return apiRequest<IStock>(
      `/api/stock/${id}`,
      { method: "GET" },
      token
    );
  }

};
