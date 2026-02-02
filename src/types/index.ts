export type UserRole = 'student' | 'instructor';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  createdAt: Date;
  profileCompleted?: boolean;
}

export interface Instructor extends User {
  role: 'instructor';
  bio: string;
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  totalStudents: number;
  totalHours: number;
  certifications: string[];
  vehicleInfo: {
    make: string;
    model: string;
    year: number;
    hasDualControls: boolean;
    isAutomatic: boolean;
  };
  serviceAreas: string[];
  lessonTypes: LessonType[];
  availability: WeeklyAvailability;
  dmvPrep: boolean;
  backgroundCheck: boolean;
  insured: boolean;
}

export interface Student extends User {
  role: 'student';
  age?: number;
  permitNumber?: string;
  experienceLevel: 'beginner' | 'some' | 'advanced';
  goals: string[];
  preferredSchedule: string;
  location: {
    address: string;
    zipCode: string;
    city: string;
    state: string;
  };
}

export type LessonType = 
  | 'behind-the-wheel'
  | 'dmv-prep'
  | 'parallel-parking'
  | 'highway-driving'
  | 'night-driving'
  | 'defensive-driving'
  | 'teen-education'
  | 'adult-refresher';

export interface TimeSlot {
  id: string;
  startTime: string; // HH:mm format
  endTime: string;   // HH:mm format
  available: boolean;
}

export interface DayAvailability {
  date: string; // YYYY-MM-DD
  timeSlots: TimeSlot[];
}

export interface WeeklyAvailability {
  monday: TimeSlot[];
  tuesday: TimeSlot[];
  wednesday: TimeSlot[];
  thursday: TimeSlot[];
  friday: TimeSlot[];
  saturday: TimeSlot[];
  sunday: TimeSlot[];
}

export interface Lesson {
  id: string;
  studentId: string;
  instructorId: string;
  instructor: Instructor;
  student: Student;
  type: LessonType;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // in hours
  price: number;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  location: string;
  notes?: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: Date;
  updatedAt: Date;
  studentConfirmed?: boolean;
  instructorConfirmed?: boolean;
}

export interface Review {
  id: string;
  lessonId: string;
  studentId: string;
  instructorId: string;
  rating: number; // 1-5
  comment: string;
  wouldRecommend: boolean;
  createdAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
  lessonId?: string;
}

export interface BookingRequest {
  instructorId: string;
  date: string;
  startTime: string;
  duration: number;
  lessonType: LessonType;
  location: string;
  notes?: string;
}

export interface PaymentInfo {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  billingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export interface Notification {
  id: string;
  userId: string;
  type: 'lesson-reminder' | 'lesson-confirmed' | 'message' | 'payment' | 'review';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}

export interface SearchFilters {
  zipCode?: string;
  lessonTypes: LessonType[];
  priceRange: [number, number];
  availability: string[];
  rating: number;
  dmvPrep: boolean;
  vehicleIncluded: boolean;
  maxDistance?: number;
}

export interface InstructorSearchResult {
  instructor: Instructor;
  distance: number;
  availability: DayAvailability[];
  nextAvailable?: string;
}