'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Calendar, 
  Users, 
  Star,
  TrendingUp,
  Clock,
  Car,
  Award,
  ToggleLeft,
  ToggleRight,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuthStore, useLessonStore } from '@/store';

export const InstructorDashboard: React.FC = () => {
  const [isAvailable, setIsAvailable] = useState(true);
  const { user } = useAuthStore();
  const { lessons, instructors } = useLessonStore();
  
  const instructor = instructors.find(i => i.id === user?.id);
  
  // Mock data for dashboard
  const earnings = {
    thisMonth: 4850,
    lastMonth: 4200,
    totalLessons: 62,
    totalHours: 124,
    averageRating: 4.8,
    completionRate: 96
  };
  
  const upcomingLessons = lessons.filter(lesson => 
    lesson.instructorId === user?.id && 
    lesson.status === 'scheduled'
  ).slice(0, 3);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-driveeasy-navy">
            Welcome back, {instructor?.firstName}!
          </h1>
          <p className="text-gray-600">
            Here's what's happening with your driving instruction business
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Availability:</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAvailable(!isAvailable)}
              className="flex items-center gap-2"
            >
              {isAvailable ? (
                <>
                  <ToggleRight className="h-5 w-5 text-green-600" />
                  <span className="text-green-600">Available</span>
                </>
              ) : (
                <>
                  <ToggleLeft className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-400">Unavailable</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </motion.div>
      
      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Earnings This Month</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${earnings.thisMonth.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +${earnings.thisMonth - earnings.lastMonth} from last month
              </p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                <span className="text-xs text-green-600">+15.5%</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{earnings.totalLessons}</div>
              <p className="text-xs text-muted-foreground">
                {earnings.totalHours} total hours taught
              </p>
              <div className="mt-2">
                <Progress value={earnings.completionRate} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {earnings.completionRate}% completion rate
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{earnings.averageRating}</div>
              <p className="text-xs text-muted-foreground">
                Based on {instructor?.reviewCount || 0} reviews
              </p>
              <div className="flex items-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(earnings.averageRating)
                        ? 'text-yellow-500 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{instructor?.totalStudents || 0}</div>
              <p className="text-xs text-muted-foreground">
                Active learners this month
              </p>
              <div className="flex items-center mt-2">
                <CheckCircle className="h-3 w-3 text-green-600 mr-1" />
                <span className="text-xs text-green-600">All verified</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
      
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Lessons */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Lessons
              </CardTitle>
              <CardDescription>
                Your next scheduled driving lessons
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingLessons.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No upcoming lessons</p>
                    <p className="text-sm text-gray-400">Students will book lessons with you soon</p>
                  </div>
                ) : (
                  upcomingLessons.map((lesson) => (
                    <div key={lesson.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-driveeasy-navy text-white rounded-full flex items-center justify-center">
                          <Car className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{lesson.student.firstName} {lesson.student.lastName}</h4>
                          <p className="text-sm text-gray-600">
                            {lesson.date} at {lesson.startTime} • {lesson.duration} hours
                          </p>
                          <p className="text-xs text-gray-500">{lesson.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{lesson.type}</Badge>
                        <p className="text-sm font-semibold mt-1">${lesson.price}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Profile Completeness */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Profile Completeness
              </CardTitle>
              <CardDescription>
                Complete your profile to attract more students
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Completion</span>
                  <span className="text-sm text-driveeasy-navy font-bold">85%</span>
                </div>
                <Progress value={85} className="h-3" />
                
                <div className="space-y-2">
                  {[
                    { label: 'Basic Information', completed: true },
                    { label: 'Vehicle Details', completed: true },
                    { label: 'Certifications', completed: true },
                    { label: 'Service Areas', completed: true },
                    { label: 'Availability Schedule', completed: false },
                    { label: 'Teaching Philosophy', completed: false }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {item.completed ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <div className="h-4 w-4 border-2 border-gray-300 rounded-full" />
                        )}
                        <span className={`text-sm ${item.completed ? 'text-gray-700' : 'text-gray-500'}`}>
                          {item.label}
                        </span>
                      </div>
                      {item.completed && (
                        <Badge variant="secondary" className="text-xs">Complete</Badge>
                      )}
                    </div>
                  ))}
                </div>
                
                <Button className="w-full mt-4">
                  Complete Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      {/* Quick Actions */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <Calendar className="h-6 w-6 mb-2" />
                <span className="text-sm">View Schedule</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <DollarSign className="h-6 w-6 mb-2" />
                <span className="text-sm">Earnings</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Users className="h-6 w-6 mb-2" />
                <span className="text-sm">Students</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Clock className="h-6 w-6 mb-2" />
                <span className="text-sm">Availability</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};