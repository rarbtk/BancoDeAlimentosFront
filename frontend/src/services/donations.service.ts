import { apiRequest } from "./api";

export interface IDonations {
  _id: string;
  donorId: string;
  product: string;
  quantity: number;
  status: "available" | "delivered" | "pending";
  expirationDate: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateDonation = Omit<IDonations,
  "_id" | "createdAt" | "updatedAt"
>;


export const donationsService = {

   create: async (
    donation: CreateDonation,
    token: string
  ): Promise<IDonations> => {
    return apiRequest<IDonations>(
      "/api/donations",
      {
        method: "POST",
        body: JSON.stringify(donation)
      },
      token
    );
  },

  getAll: async (token: string): Promise<IDonations[]> => {
    return apiRequest<IDonations[]>(
      "/api/donations",
      { method: "GET" },
      token
    );
  },

  getById: async (
    id: string,
    token: string
  ): Promise<IDonations> => {
    return apiRequest<IDonations>(
      `/api/donations/${id}`,
      { method: "GET" },
      token
    );
  },

  delete: async (
    id: string,
    token: string
  ): Promise<void> => {
    return apiRequest<void>(
      `/api/donations/${id}`,
      { method: "DELETE" },
      token
    );
  },

  update: async (
    id: string,
    donation: Partial<CreateDonation>,
    token: string
  ): Promise<IDonations> => {
    return apiRequest<IDonations>(
      `/api/donations/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(donation)
      },
      token
    );
  },

};
