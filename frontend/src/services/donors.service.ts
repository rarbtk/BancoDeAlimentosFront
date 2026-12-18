
import { apiRequest } from "./api";

export interface IDonor{
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  type: "individual" | "company";
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateDonor = Omit<
  IDonor,
  "_id" | "createdAt" | "updatedAt"
>;


export const DonorsService = {

   create: async (
    donor: CreateDonor,
    token: string
  ): Promise<IDonor> => {
    return apiRequest<IDonor>(
      "/api/donors",
      {
        method: "POST",
        body: JSON.stringify(donor)
      },
      token
    );
  },

  getAll: async (token: string): Promise<IDonor[]> => {
    return apiRequest<IDonor[]>(
      "/api/donors",
      { method: "GET" },
      token
    );
  },

  getById: async (
    id: string,
    token: string
  ): Promise<IDonor> => {
    return apiRequest<IDonor>(
      `/api/donors/${id}`,
      { method: "GET" },
      token
    );
  },

  delete: async (
    id: string,
    token: string
  ): Promise<void> => {
    return apiRequest<void>(
      `/api/donors/${id}`,
      { method: "DELETE" },
      token
    );
  },

  edit: async (
    id: string,
    donor: Partial<CreateDonor>,
    token: string
  ): Promise<IDonor> => {
    return apiRequest<IDonor>(
      `/api/donors/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(donor)
      },
      token
    );
  },

};
