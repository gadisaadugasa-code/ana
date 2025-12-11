// types/student.ts - Type definitions
export interface StudentRegistration {
  id: string;
  firstName: string;
  lastName: string;
  studentId: string;
  email: string;
  gradeLevel: GradeLevel;
  selectedClubs: Club[];
  emergencyContact: string;
  medicalInfo?: string;
  registrationDate: Date;
  status: 'pending' | 'confirmed' | 'rejected';
}

export type GradeLevel = 'Freshman' | 'Sophomore' | 'Junior' | 'Senior';

export interface Club {
  id: string;
  name: string;
  description: string;
  meetingDays: string[];
  meetingTime: string;
  location: string;
  capacity: number;
  advisor: string;
  requirements?: string[];
}