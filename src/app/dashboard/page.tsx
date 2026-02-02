'use client';

import { Layout } from '@/components/layout/Layout';
import { StudentDashboard } from '@/components/features/StudentDashboard';
import { InstructorDashboard } from '@/components/features/InstructorDashboard';
import { useAuthStore } from '@/store';

export default function Dashboard() {
  const { user } = useAuthStore();
  
  if (!user) {
    return <div>Loading...</div>;
  }
  
  return (
    <Layout>
      {user.role === 'student' ? <StudentDashboard /> : <InstructorDashboard />}
    </Layout>
  );
}