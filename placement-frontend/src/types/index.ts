export interface Student {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  department: string;
  cgpa: number;
  graduationYear: number;
}

export type StudentInput = Omit<Student, "id">;

export interface Company {
  id: number;
  name: string;
  email: string;
  location: string;
  packageOffered: number;
  jobRole: string;
}

export type CompanyInput = Omit<Company, "id">;

export interface PlacementDrive {
  id: number;
  companyName: string;
  driveDate: string;
  jobRole: string;
  eligibilityCGPA: number;
  location: string;
}

export type PlacementDriveInput = Omit<PlacementDrive, "id">;
