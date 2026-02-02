import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserRole, Lesson, Message, Notification, Instructor, Student } from '@/types';
import { mockInstructors, mockStudents, mockLessons, mockMessages, mockNotifications } from '@/mock/data';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  register: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    phone?: string;
  }) => Promise<{ success: boolean; error?: string }>;
}

interface LessonState {
  lessons: Lesson[];
  instructors: Instructor[];
  selectedInstructor: Instructor | null;
  bookingData: {
    instructorId: string;
    date: string;
    startTime: string;
    duration: number;
    lessonType: string;
    location: string;
    notes?: string;
  } | null;
  setLessons: (lessons: Lesson[]) => void;
  addLesson: (lesson: Lesson) => void;
  updateLesson: (id: string, updates: Partial<Lesson>) => void;
  setSelectedInstructor: (instructor: Instructor | null) => void;
  setBookingData: (data: any) => void;
  clearBookingData: () => void;
}

interface MessageState {
  messages: Message[];
  notifications: Notification[];
  unreadCount: number;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  markMessageAsRead: (messageId: string) => void;
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (notificationId: string) => void;
  getUnreadCount: () => number;
}

interface UIState {
  isLoading: boolean;
  sidebarOpen: boolean;
  currentPath: string;
  setLoading: (loading: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
  setCurrentPath: (path: string) => void;
}

// Auth Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string, role: UserRole) => {
        try {
          // Mock authentication - in real app would call API
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          let user: User | null = null;
          
          if (role === 'instructor') {
            user = mockInstructors.find(i => i.email === email) || null;
          } else {
            user = mockStudents.find(s => s.email === email) || null;
          }
          
          if (user && password === 'password123') { // Mock password
            set({ user, isAuthenticated: true });
            return { success: true };
          } else {
            return { success: false, error: 'Invalid email or password' };
          }
        } catch (error) {
          return { success: false, error: 'Login failed. Please try again.' };
        }
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      
      register: async (userData) => {
        try {
          // Mock registration - in real app would call API
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const newUser: User = {
            id: role === 'instructor' ? `ins-${Date.now()}` : `stu-${Date.now()}`,
            ...userData,
            createdAt: new Date(),
            profileCompleted: false
          };
          
          set({ user: newUser, isAuthenticated: true });
          return { success: true };
        } catch (error) {
          return { success: false, error: 'Registration failed. Please try again.' };
        }
      }
    }),
    {
      name: 'driveeasy-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated })
    }
  )
);

// Lesson Store
export const useLessonStore = create<LessonState>()(
  persist(
    (set, get) => ({
      lessons: mockLessons,
      instructors: mockInstructors,
      selectedInstructor: null,
      bookingData: null,
      
      setLessons: (lessons) => set({ lessons }),
      
      addLesson: (lesson) => set((state) => ({ 
        lessons: [...state.lessons, lesson] 
      })),
      
      updateLesson: (id, updates) => set((state) => ({
        lessons: state.lessons.map(lesson => 
          lesson.id === id ? { ...lesson, ...updates } : lesson
        )
      })),
      
      setSelectedInstructor: (instructor) => set({ selectedInstructor: instructor }),
      
      setBookingData: (data) => set({ bookingData: data }),
      
      clearBookingData: () => set({ bookingData: null })
    }),
    {
      name: 'driveeasy-lessons',
      partialize: (state) => ({ 
        lessons: state.lessons, 
        bookingData: state.bookingData,
        selectedInstructor: state.selectedInstructor
      })
    }
  )
);

// Message Store
export const useMessageStore = create<MessageState>()(
  persist(
    (set, get) => ({
      messages: mockMessages,
      notifications: mockNotifications,
      unreadCount: 0,
      
      setMessages: (messages) => set({ messages }),
      
      addMessage: (message) => set((state) => ({ 
        messages: [...state.messages, message] 
      })),
      
      markMessageAsRead: (messageId) => set((state) => ({
        messages: state.messages.map(msg => 
          msg.id === messageId ? { ...msg, read: true } : msg
        )
      })),
      
      setNotifications: (notifications) => set({ notifications }),
      
      addNotification: (notification) => set((state) => ({ 
        notifications: [notification, ...state.notifications] 
      })),
      
      markNotificationAsRead: (notificationId) => set((state) => ({
        notifications: state.notifications.map(notif => 
          notif.id === notificationId ? { ...notif, read: true } : notif
        )
      })),
      
      getUnreadCount: () => {
        const { notifications } = get();
        return notifications.filter(n => !n.read).length;
      }
    }),
    {
      name: 'driveeasy-messages',
      partialize: (state) => ({ notifications: state.notifications })
    }
  )
);

// UI Store
export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  sidebarOpen: false,
  currentPath: '/',
  
  setLoading: (loading) => set({ isLoading: loading }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setCurrentPath: (path) => set({ currentPath: path })
}));

// Combined hooks for easier access
export const useStore = () => {
  const auth = useAuthStore();
  const lessons = useLessonStore();
  const messages = useMessageStore();
  const ui = useUIStore();
  
  return {
    auth,
    lessons,
    messages,
    ui
  };
};