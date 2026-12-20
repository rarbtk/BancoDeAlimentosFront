
import { apiRequest } from "./api";

export interface IOrganization {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  peopleCount: number;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateOrganization = Omit<
  IOrganization,
  "_id" | "createdAt" | "updatedAt"
>;


export const OrganizationsService = {

   create: async (
    organization: CreateOrganization,
    token: string
  ): Promise<IOrganization> => {
    return apiRequest<IOrganization>(
      "/api/organizations",
      {
        method: "POST",
        body: JSON.stringify(organization)
      },
      token
    );
  },

  getAll: async (token: string): Promise<IOrganization[]> => {
    return apiRequest<IOrganization[]>(
      "/api/organizations",
      { method: "GET" },
      token
    );
  },

  getById: async (
    id: string,
    token: string
  ): Promise<IOrganization> => {
    return apiRequest<IOrganization>(
      `/api/organizations/${id}`,
      { method: "GET" },
      token
    );
  },

  delete: async (
    id: string,
    token: string
  ): Promise<void> => {
    return apiRequest<void>(
      `/api/organizations/${id}`,
      { method: "DELETE" },
      token
    );
  },

  edit: async (
    id: string,
    organization: Partial<CreateOrganization>,
    token: string
  ): Promise<IOrganization> => {
    return apiRequest<IOrganization>(
      `/api/organizations/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(organization)
      },
      token
    );
  },

};
