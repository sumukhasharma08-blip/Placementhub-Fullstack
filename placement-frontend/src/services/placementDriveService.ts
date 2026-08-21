import api from "./api";
import type { PlacementDrive, PlacementDriveInput } from "../types";

export const placementDriveService = {
  getAll: async () => (await api.get<PlacementDrive[]>("/placement/drives")).data,
  create: async (drive: PlacementDriveInput) =>
    (await api.post<PlacementDrive>("/placement/drives", drive)).data,
};
