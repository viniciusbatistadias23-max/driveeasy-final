import { Instructor, Student, Lesson, Review, Message, Notification, TimeSlot, LessonType, WeeklyAvailability } from '@/types';

// Helper function to generate time slots
const generateTimeSlots = (startHour: number, endHour: number, availableSlots: number[]): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let hour = startHour; hour < endHour; hour++) {
    slots.push({
      id: `slot-${hour}`,
      startTime: `${hour.toString().padStart(2, '0')}:00`,
      endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
      available: availableSlots.includes(hour)
    });
  }
  return slots;
};

// Helper function to generate weekly availability
const generateWeeklyAvailability = (instructorId: string): WeeklyAvailability => {
  const availabilityMap: Record<string, number[]> = {
    'ins-1': [9, 10, 11, 14, 15, 16, 17], // Monday-Friday
    'ins-2': [8, 9, 10, 11, 14, 15, 16], // More flexible
    'ins-3': [10, 11, 12, 13, 14, 15, 16, 17], // Mid-day focus
    'ins-4': [7, 8, 9, 16, 17, 18, 19], // Early morning + evening
    'ins-5': [9, 10, 11, 12, 13, 14, 15], // Standard business hours
    'ins-6': [14, 15, 16, 17, 18, 19, 20], // Afternoon/evening
    'ins-7': [8, 9, 10, 11, 12, 13, 14], // Morning focus
    'ins-8': [10, 11, 12, 13, 14, 15, 16, 17, 18], // Extended hours
    'ins-9': [9, 10, 11, 12, 13, 14, 15, 16], // Standard
    'ins-10': [8, 9, 10, 11, 14, 15, 16, 17, 18] // Flexible
  };

  const availableSlots = availabilityMap[instructorId] || [9, 10, 11, 14, 15, 16];
  
  return {
    monday: generateTimeSlots(7, 21, availableSlots),
    tuesday: generateTimeSlots(7, 21, availableSlots),
    wednesday: generateTimeSlots(7, 21, availableSlots),
    thursday: generateTimeSlots(7, 21, availableSlots),
    friday: generateTimeSlots(7, 21, availableSlots),
    saturday: generateTimeSlots(8, 20, availableSlots.slice(0, -2)), // Weekend shorter
    sunday: generateTimeSlots(9, 18, availableSlots.slice(0, -3))
  };
};

// Mock Instructors
export const mockInstructors: Instructor[] = [
  {
    id: 'ins-1',
    email: 'michael.rodriguez@driveeasy.com',
    firstName: 'Michael',
    lastName: 'Rodriguez',
    role: 'instructor',
    avatar: '/avatars/michael.jpg',
    phone: '+1 (555) 123-4567',
    createdAt: new Date('2023-01-15'),
    profileCompleted: true,
    bio: 'Former DMV examiner with 15+ years of experience. Specialized in nervous drivers and test preparation. Patient, calm, and focused on building confidence.',
    hourlyRate: 75,
    rating: 4.9,
    reviewCount: 127,
    totalStudents: 289,
    totalHours: 3420,
    certifications: ['DMV Certified', 'Defensive Driving Instructor', 'Teen Driving Education'],
    vehicleInfo: {
      make: 'Toyota',
      model: 'Camry',
      year: 2023,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90210', '90211', '90212', '90067', '90069'],
    lessonTypes: ['behind-the-wheel', 'dmv-prep', 'parallel-parking', 'defensive-driving', 'teen-education'],
    availability: generateWeeklyAvailability('ins-1'),
    dmvPrep: true,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-2',
    email: 'sarah.chen@driveeasy.com',
    firstName: 'Sarah',
    lastName: 'Chen',
    role: 'instructor',
    avatar: '/avatars/sarah.jpg',
    phone: '+1 (555) 234-5678',
    createdAt: new Date('2023-02-20'),
    profileCompleted: true,
    bio: 'Professional driving instructor with a passion for teaching safe driving habits. Bilingual (English/Mandarin). Excellent with teenagers and adult learners.',
    hourlyRate: 85,
    rating: 4.8,
    reviewCount: 98,
    totalStudents: 201,
    totalHours: 2890,
    certifications: ['Professional Driving Instructor', 'Teen Education Specialist', 'Bilingual Education'],
    vehicleInfo: {
      make: 'Honda',
      model: 'Accord',
      year: 2022,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90210', '90211', '90024', '90025', '90036'],
    lessonTypes: ['behind-the-wheel', 'dmv-prep', 'teen-education', 'adult-refresher', 'highway-driving'],
    availability: generateWeeklyAvailability('ins-2'),
    dmvPrep: true,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-3',
    email: 'james.wilson@driveeasy.com',
    firstName: 'James',
    lastName: 'Wilson',
    role: 'instructor',
    avatar: '/avatars/james.jpg',
    phone: '+1 (555) 345-6789',
    createdAt: new Date('2023-03-10'),
    profileCompleted: true,
    bio: 'Retired police officer with 20+ years in traffic safety. Expert in defensive driving and accident prevention. Firm but fair teaching style.',
    hourlyRate: 90,
    rating: 4.7,
    reviewCount: 156,
    totalStudents: 342,
    totalHours: 4100,
    certifications: ['Law Enforcement Driving Instructor', 'Defensive Driving Expert', 'Advanced Vehicle Control'],
    vehicleInfo: {
      make: 'Ford',
      model: 'Fusion',
      year: 2023,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90210', '90067', '90069', '90048', '90036'],
    lessonTypes: ['defensive-driving', 'highway-driving', 'night-driving', 'advanced-skills', 'adult-refresher'],
    availability: generateWeeklyAvailability('ins-3'),
    dmvPrep: false,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-4',
    email: 'emily.johnson@driveeasy.com',
    firstName: 'Emily',
    lastName: 'Johnson',
    role: 'instructor',
    avatar: '/avatars/emily.jpg',
    phone: '+1 (555) 456-7890',
    createdAt: new Date('2023-04-05'),
    profileCompleted: true,
    bio: 'Patient and encouraging instructor specializing in anxious drivers and beginners. Creates a comfortable learning environment with proven success rates.',
    hourlyRate: 70,
    rating: 4.9,
    reviewCount: 89,
    totalStudents: 178,
    totalHours: 2150,
    certifications: ['Anxiety Management in Driving', 'Beginner Specialist', 'Patient Education Techniques'],
    vehicleInfo: {
      make: 'Nissan',
      model: 'Altima',
      year: 2022,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90211', '90212', '90024', '90025', '90034'],
    lessonTypes: ['behind-the-wheel', 'parallel-parking', 'teen-education', 'beginner-friendly'],
    availability: generateWeeklyAvailability('ins-4'),
    dmvPrep: true,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-5',
    email: 'david.martinez@driveeasy.com',
    firstName: 'David',
    lastName: 'Martinez',
    role: 'instructor',
    avatar: '/avatars/david.jpg',
    phone: '+1 (555) 567-8901',
    createdAt: new Date('2023-05-12'),
    profileCompleted: true,
    bio: 'Former race car driver turned driving instructor. Teaches advanced techniques and vehicle control. Perfect for drivers looking to enhance their skills.',
    hourlyRate: 95,
    rating: 4.8,
    reviewCount: 67,
    totalStudents: 134,
    totalHours: 1680,
    certifications: ['Advanced Driving Techniques', 'Performance Driving Instructor', 'Vehicle Control Specialist'],
    vehicleInfo: {
      make: 'BMW',
      model: '330i',
      year: 2023,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90210', '90067', '90069', '90046', '90028'],
    lessonTypes: ['advanced-skills', 'highway-driving', 'night-driving', 'performance-driving'],
    availability: generateWeeklyAvailability('ins-5'),
    dmvPrep: false,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-6',
    email: 'lisa.anderson@driveeasy.com',
    firstName: 'Lisa',
    lastName: 'Anderson',
    role: 'instructor',
    avatar: '/avatars/lisa.jpg',
    phone: '+1 (555) 678-9012',
    createdAt: new Date('2023-06-18'),
    profileCompleted: true,
    bio: 'Mother of three who understands the importance of safe driving. Specializes in teen education and creating responsible young drivers.',
    hourlyRate: 65,
    rating: 4.6,
    reviewCount: 112,
    totalStudents: 267,
    totalHours: 3200,
    certifications: ['Teen Education Specialist', 'Parent-Teen Driving Coach', 'School Safety Instructor'],
    vehicleInfo: {
      make: 'Hyundai',
      model: 'Elantra',
      year: 2023,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90211', '90212', '90024', '90049', '90064'],
    lessonTypes: ['teen-education', 'behind-the-wheel', 'dmv-prep', 'parallel-parking'],
    availability: generateWeeklyAvailability('ins-6'),
    dmvPrep: true,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-7',
    email: 'robert.taylor@driveeasy.com',
    firstName: 'Robert',
    lastName: 'Taylor',
    role: 'instructor',
    avatar: '/avatars/robert.jpg',
    phone: '+1 (555) 789-0123',
    createdAt: new Date('2023-07-22'),
    profileCompleted: true,
    bio: 'Military veteran with disciplined teaching approach. Expert in precision driving and situational awareness. Excellent results with nervous drivers.',
    hourlyRate: 80,
    rating: 4.7,
    reviewCount: 94,
    totalStudents: 198,
    totalHours: 2370,
    certifications: ['Military Driving Instructor', 'Precision Driving', 'Situational Awareness Training'],
    vehicleInfo: {
      make: 'Chevrolet',
      model: 'Malibu',
      year: 2022,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90210', '90067', '90036', '90048', '90069'],
    lessonTypes: ['defensive-driving', 'precision-driving', 'dmv-prep', 'adult-refresher'],
    availability: generateWeeklyAvailability('ins-7'),
    dmvPrep: true,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-8',
    email: 'jennifer.white@driveeasy.com',
    firstName: 'Jennifer',
    lastName: 'White',
    role: 'instructor',
    avatar: '/avatars/jennifer.jpg',
    phone: '+1 (555) 890-1234',
    createdAt: new Date('2023-08-30'),
    profileCompleted: true,
    bio: 'Professional driving instructor with background in education psychology. Adapts teaching style to individual learning needs. Great with all age groups.',
    hourlyRate: 72,
    rating: 4.8,
    reviewCount: 76,
    totalStudents: 156,
    totalHours: 1870,
    certifications: ['Educational Psychology Applied to Driving', 'Adaptive Learning Specialist', 'Multi-age Instruction'],
    vehicleInfo: {
      make: 'Mazda',
      model: '6',
      year: 2023,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90211', '90024', '90025', '90034', '90035'],
    lessonTypes: ['behind-the-wheel', 'teen-education', 'adult-refresher', 'adaptive-learning'],
    availability: generateWeeklyAvailability('ins-8'),
    dmvPrep: true,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-9',
    email: 'william.brown@driveeasy.com',
    firstName: 'William',
    lastName: 'Brown',
    role: 'instructor',
    avatar: '/avatars/william.jpg',
    phone: '+1 (555) 901-2345',
    createdAt: new Date('2023-09-14'),
    profileCompleted: true,
    bio: 'Former truck driver with extensive experience in all vehicle types. Specializes in highway driving and commercial vehicle preparation. Calm and methodical.',
    hourlyRate: 78,
    rating: 4.5,
    reviewCount: 103,
    totalStudents: 224,
    totalHours: 2680,
    certifications: ['Commercial Vehicle Instructor', 'Highway Driving Specialist', 'Large Vehicle Experience'],
    vehicleInfo: {
      make: 'Volkswagen',
      model: 'Passat',
      year: 2022,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90210', '90067', '90046', '90028', '90038'],
    lessonTypes: ['highway-driving', 'commercial-prep', 'defensive-driving', 'night-driving'],
    availability: generateWeeklyAvailability('ins-9'),
    dmvPrep: false,
    backgroundCheck: true,
    insured: true
  },
  {
    id: 'ins-10',
    email: 'maria.garcia@driveeasy.com',
    firstName: 'Maria',
    lastName: 'Garcia',
    role: 'instructor',
    avatar: '/avatars/maria.jpg',
    phone: '+1 (555) 012-3456',
    createdAt: new Date('2023-10-08'),
    profileCompleted: true,
    bio: 'Bilingual instructor (English/Spanish) with warm, patient teaching style. Specializes in making new drivers feel comfortable and confident.',
    hourlyRate: 68,
    rating: 4.9,
    reviewCount: 81,
    totalStudents: 167,
    totalHours: 2000,
    certifications: ['Bilingual Education', 'Confidence Building Specialist', 'Community Driving Safety'],
    vehicleInfo: {
      make: 'Kia',
      model: 'Optima',
      year: 2023,
      hasDualControls: true,
      isAutomatic: true
    },
    serviceAreas: ['90211', '90212', '90024', '90025', '90036'],
    lessonTypes: ['behind-the-wheel', 'teen-education', 'parallel-parking', 'bilingual-instruction'],
    availability: generateWeeklyAvailability('ins-10'),
    dmvPrep: true,
    backgroundCheck: true,
    insured: true
  }
];

// Mock Students
export const mockStudents: Student[] = [
  {
    id: 'stu-1',
    email: 'alex.thompson@email.com',
    firstName: 'Alex',
    lastName: 'Thompson',
    role: 'student',
    avatar: '/avatars/alex.jpg',
    phone: '+1 (555) 111-2222',
    createdAt: new Date('2024-01-15'),
    profileCompleted: true,
    age: 16,
    permitNumber: 'CA1234567',
    experienceLevel: 'beginner',
    goals: ['Get driver license', 'Build confidence', 'Learn parking'],
    preferredSchedule: 'Weekday afternoons',
    location: {
      address: '123 Rodeo Drive',
      zipCode: '90210',
      city: 'Beverly Hills',
      state: 'CA'
    }
  },
  {
    id: 'stu-2',
    email: 'emma.davis@email.com',
    firstName: 'Emma',
    lastName: 'Davis',
    role: 'student',
    avatar: '/avatars/emma.jpg',
    phone: '+1 (555) 222-3333',
    createdAt: new Date('2024-02-20'),
    profileCompleted: true,
    age: 32,
    permitNumber: 'CA7654321',
    experienceLevel: 'some',
    goals: ['Pass DMV test', 'Improve highway driving', 'Night driving practice'],
    preferredSchedule: 'Weekend mornings',
    location: {
      address: '456 Sunset Blvd',
      zipCode: '90028',
      city: 'Los Angeles',
      state: 'CA'
    }
  }
];

// Mock Lessons
export const mockLessons: Lesson[] = [
  {
    id: 'les-1',
    studentId: 'stu-1',
    instructorId: 'ins-1',
    instructor: mockInstructors[0],
    student: mockStudents[0],
    type: 'behind-the-wheel',
    date: '2024-12-20',
    startTime: '14:00',
    endTime: '16:00',
    duration: 2,
    price: 150,
    status: 'scheduled',
    location: '123 Rodeo Drive, Beverly Hills, CA 90210',
    notes: 'First lesson - focus on basic controls and residential driving',
    paymentStatus: 'paid',
    createdAt: new Date('2024-12-15'),
    updatedAt: new Date('2024-12-15'),
    studentConfirmed: true,
    instructorConfirmed: false
  },
  {
    id: 'les-2',
    studentId: 'stu-2',
    instructorId: 'ins-2',
    instructor: mockInstructors[1],
    student: mockStudents[1],
    type: 'dmv-prep',
    date: '2024-12-22',
    startTime: '10:00',
    endTime: '12:00',
    duration: 2,
    price: 170,
    status: 'confirmed',
    location: 'DMV Office - Hollywood, CA',
    notes: 'DMV test preparation - focus on parallel parking and three-point turns',
    paymentStatus: 'paid',
    createdAt: new Date('2024-12-16'),
    updatedAt: new Date('2024-12-18'),
    studentConfirmed: true,
    instructorConfirmed: true
  }
];

// Mock Reviews
export const mockReviews: Review[] = [
  {
    id: 'rev-1',
    lessonId: 'les-1',
    studentId: 'stu-1',
    instructorId: 'ins-1',
    rating: 5,
    comment: 'Michael is an amazing instructor! Very patient and explained everything clearly. I was so nervous before my first lesson, but he made me feel comfortable right away. Highly recommend!',
    wouldRecommend: true,
    createdAt: new Date('2024-12-10')
  },
  {
    id: 'rev-2',
    lessonId: 'les-2',
    studentId: 'stu-2',
    instructorId: 'ins-2',
    rating: 4,
    comment: 'Sarah is very knowledgeable and professional. Great at explaining DMV requirements. Only wish we had more time for highway practice.',
    wouldRecommend: true,
    createdAt: new Date('2024-12-08')
  }
];

// Mock Messages
export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    senderId: 'ins-1',
    receiverId: 'stu-1',
    content: 'Hi Alex! Looking forward to our lesson tomorrow. We\'ll start with basic vehicle controls and then practice in a quiet residential area.',
    timestamp: new Date('2024-12-19T18:30:00'),
    read: true,
    lessonId: 'les-1'
  },
  {
    id: 'msg-2',
    senderId: 'stu-1',
    receiverId: 'ins-1',
    content: 'Thank you Michael! I\'m a bit nervous but excited to learn. See you tomorrow at 2pm!',
    timestamp: new Date('2024-12-19T19:15:00'),
    read: true,
    lessonId: 'les-1'
  }
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'not-1',
    userId: 'stu-1',
    type: 'lesson-reminder',
    title: 'Lesson Reminder',
    message: 'You have a lesson with Michael Rodriguez tomorrow at 2:00 PM',
    read: false,
    createdAt: new Date('2024-12-19T09:00:00'),
    actionUrl: '/dashboard/lessons/les-1'
  },
  {
    id: 'not-2',
    userId: 'stu-2',
    type: 'lesson-confirmed',
    title: 'Lesson Confirmed',
    message: 'Your DMV prep lesson with Sarah Chen has been confirmed for Dec 22 at 10:00 AM',
    read: true,
    createdAt: new Date('2024-12-18T14:30:00'),
    actionUrl: '/dashboard/lessons/les-2'
  }
];

// Helper function to get instructor by ID
export const getInstructorById = (id: string): Instructor | undefined => {
  return mockInstructors.find(instructor => instructor.id === id);
};

// Helper function to get student by ID
export const getStudentById = (id: string): Student | undefined => {
  return mockStudents.find(student => student.id === id);
};

// Helper function to get lessons for a user
export const getLessonsForUser = (userId: string, role: 'student' | 'instructor'): Lesson[] => {
  return mockLessons.filter(lesson => 
    role === 'student' ? lesson.studentId === userId : lesson.instructorId === userId
  );
};

// Helper function to get messages for a user
export const getMessagesForUser = (userId: string): Message[] => {
  return mockMessages.filter(message => 
    message.senderId === userId || message.receiverId === userId
  );
};

// Helper function to get notifications for a user
export const getNotificationsForUser = (userId: string): Notification[] => {
  return mockNotifications.filter(notification => notification.userId === userId);
};

// Helper function to search instructors by zip code
export const searchInstructorsByZip = (zipCode: string): Instructor[] => {
  return mockInstructors.filter(instructor => 
    instructor.serviceAreas.includes(zipCode)
  );
};

// Helper function to calculate distance between zip codes (mock implementation)
export const calculateDistance = (zip1: string, zip2: string): number => {
  // Mock distance calculation - in real app, would use geocoding API
  const distanceMap: Record<string, Record<string, number>> = {
    '90210': {
      '90210': 0,
      '90211': 2.1,
      '90212': 3.5,
      '90067': 4.2,
      '90069': 5.8,
      '90024': 6.3,
      '90025': 7.1,
      '90036': 8.4,
      '90048': 9.2,
      '90046': 10.1,
      '90028': 11.5,
      '90038': 12.3,
      '90049': 13.7,
      '90064': 14.2,
      '90034': 15.6,
      '90035': 16.8
    }
  };
  
  return distanceMap[zip1]?.[zip2] || Math.random() * 20 + 1; // Random distance if not in map
};