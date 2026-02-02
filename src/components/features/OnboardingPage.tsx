'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Car, 
  User, 
  MapPin, 
  Calendar, 
  Target, 
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { useAuthStore } from '@/store';

interface OnboardingData {
  experienceLevel: string;
  goals: string[];
  schedule: string;
  location: {
    address: string;
    zipCode: string;
    city: string;
    state: string;
  };
  age?: number;
  permitNumber?: string;
}

export const OnboardingPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    experienceLevel: '',
    goals: [],
    schedule: '',
    location: {
      address: '',
      zipCode: '',
      city: '',
      state: ''
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const router = useRouter();
  const { user } = useAuthStore();
  
  const totalSteps = user?.role === 'student' ? 4 : 3;
  const progress = (step / totalSteps) * 100;
  
  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };
  
  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };
  
  const handleComplete = async () => {
    setIsLoading(true);
    // Simulate saving onboarding data
    await new Promise(resolve => setTimeout(resolve, 2000));
    router.push('/dashboard');
  };
  
  const updateOnboardingData = (field: string, value: any) => {
    setOnboardingData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const updateLocation = (field: string, value: string) => {
    setOnboardingData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value
      }
    }));
  };
  
  const toggleGoal = (goal: string) => {
    setOnboardingData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };
  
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
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    },
    exit: {
      x: -50,
      opacity: 0
    }
  };
  
  const renderStep = () => {
    switch (step) {
      case 1:
        return <ExperienceStep data={onboardingData} updateData={updateOnboardingData} />;
      case 2:
        return <GoalsStep data={onboardingData} toggleGoal={toggleGoal} />;
      case 3:
        return user?.role === 'student' 
          ? <LocationStep data={onboardingData} updateLocation={updateLocation} updateData={updateOnboardingData} />
          : <InstructorScheduleStep data={onboardingData} updateData={updateOnboardingData} />;
      case 4:
        return <ScheduleStep data={onboardingData} updateData={updateOnboardingData} />;
      default:
        return null;
    }
  };
  
  const isStepValid = () => {
    switch (step) {
      case 1:
        return onboardingData.experienceLevel !== '';
      case 2:
        return onboardingData.goals.length > 0;
      case 3:
        if (user?.role === 'student') {
          return onboardingData.location.zipCode !== '' && onboardingData.location.city !== '';
        } else {
          return onboardingData.schedule !== '';
        }
      case 4:
        return onboardingData.schedule !== '';
      default:
        return false;
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-driveeasy-navy to-blue-900 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-driveeasy-yellow text-driveeasy-navy">
              <Car className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold text-white">DriveEasy</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome to DriveEasy!
          </h1>
          <p className="text-blue-200">
            Let's get your profile set up in just a few steps
          </p>
        </motion.div>
        
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-blue-200 mb-2">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
        
        {/* Step Content */}
        <motion.div
          key={step}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <Card className="border-0 shadow-2xl">
            <CardContent className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-between mt-8"
        >
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={step === 1}
            className="border-white text-white hover:bg-white hover:text-driveeasy-navy"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!isStepValid() || isLoading}
            className="bg-driveeasy-yellow text-driveeasy-navy hover:bg-yellow-400"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-driveeasy-navy border-t-transparent rounded-full animate-spin" />
                Processing...
              </div>
            ) : step === totalSteps ? (
              <>
                Complete
                <CheckCircle className="h-4 w-4 ml-2" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

// Step Components
const ExperienceStep: React.FC<{ data: any; updateData: (field: string, value: any) => void }> = ({ data, updateData }) => (
  <div className="space-y-6">
    <div className="text-center">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Car className="h-8 w-8 text-driveeasy-navy" />
      </div>
      <h2 className="text-2xl font-bold text-driveeasy-navy mb-2">What's your experience level?</h2>
      <p className="text-gray-600">This helps us match you with the right instructor</p>
    </div>
    
    <RadioGroup value={data.experienceLevel} onValueChange={(value) => updateData('experienceLevel', value)}>
      {[
        { value: 'beginner', label: 'Complete Beginner', desc: 'Never driven before or very limited experience' },
        { value: 'some', label: 'Some Experience', desc: 'Driven before but need to build skills and confidence' },
        { value: 'advanced', label: 'Experienced Driver', desc: 'Comfortable driving but need specific skills or test prep' }
      ].map((option) => (
        <div key={option.value} className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
          <RadioGroupItem value={option.value} id={option.value} />
          <div className="flex-1">
            <Label htmlFor={option.value} className="font-medium cursor-pointer">
              {option.label}
            </Label>
            <p className="text-sm text-gray-600">{option.desc}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  </div>
);

const GoalsStep: React.FC<{ data: any; toggleGoal: (goal: string) => void }> = ({ data, toggleGoal }) => (
  <div className="space-y-6">
    <div className="text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Target className="h-8 w-8 text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-driveeasy-navy mb-2">What are your driving goals?</h2>
      <p className="text-gray-600">Select all that apply (choose at least one)</p>
    </div>
    
    <div className="grid gap-3">
      {[
        'Get driver license',
        'Build confidence',
        'Learn parking skills',
        'Highway driving',
        'Pass DMV test',
        'Night driving practice',
        'Defensive driving',
        'Refresh skills'
      ].map((goal) => (
        <div key={goal} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
          <Checkbox
            id={goal}
            checked={data.goals.includes(goal)}
            onCheckedChange={() => toggleGoal(goal)}
          />
          <Label htmlFor={goal} className="cursor-pointer flex-1">
            {goal}
          </Label>
        </div>
      ))}
    </div>
  </div>
);

const LocationStep: React.FC<{ data: any; updateLocation: (field: string, value: string) => void; updateData: (field: string, value: any) => void }> = ({ data, updateLocation, updateData }) => (
  <div className="space-y-6">
    <div className="text-center">
      <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <MapPin className="h-8 w-8 text-driveeasy-yellow" />
      </div>
      <h2 className="text-2xl font-bold text-driveeasy-navy mb-2">Where are you located?</h2>
      <p className="text-gray-600">We'll find instructors near you</p>
    </div>
    
    <div className="space-y-4">
      <div>
        <Label htmlFor="address">Street Address</Label>
        <Input
          id="address"
          placeholder="123 Main Street"
          value={data.location.address}
          onChange={(e) => updateLocation('address', e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            placeholder="Los Angeles"
            value={data.location.city}
            onChange={(e) => updateLocation('city', e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="state">State</Label>
          <Input
            id="state"
            placeholder="CA"
            value={data.location.state}
            onChange={(e) => updateLocation('state', e.target.value)}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="zipCode">ZIP Code</Label>
        <Input
          id="zipCode"
          placeholder="90210"
          value={data.location.zipCode}
          onChange={(e) => updateLocation('zipCode', e.target.value)}
          required
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="age">Age</Label>
          <Input
            id="age"
            type="number"
            placeholder="16"
            value={data.age || ''}
            onChange={(e) => updateData('age', parseInt(e.target.value) || undefined)}
          />
        </div>
        <div>
          <Label htmlFor="permitNumber">Permit Number (if you have one)</Label>
          <Input
            id="permitNumber"
            placeholder="CA1234567"
            value={data.permitNumber || ''}
            onChange={(e) => updateData('permitNumber', e.target.value)}
          />
        </div>
      </div>
    </div>
  </div>
);

const ScheduleStep: React.FC<{ data: any; updateData: (field: string, value: any) => void }> = ({ data, updateData }) => (
  <div className="space-y-6">
    <div className="text-center">
      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Calendar className="h-8 w-8 text-purple-600" />
      </div>
      <h2 className="text-2xl font-bold text-driveeasy-navy mb-2">When do you prefer to have lessons?</h2>
      <p className="text-gray-600">This helps instructors know your availability</p>
    </div>
    
    <RadioGroup value={data.schedule} onValueChange={(value) => updateData('schedule', value)}>
      {[
        { value: 'weekday-mornings', label: 'Weekday Mornings', desc: 'Monday - Friday, 8AM - 12PM' },
        { value: 'weekday-afternoons', label: 'Weekday Afternoons', desc: 'Monday - Friday, 12PM - 5PM' },
        { value: 'weekday-evenings', label: 'Weekday Evenings', desc: 'Monday - Friday, 5PM - 8PM' },
        { value: 'weekend-mornings', label: 'Weekend Mornings', desc: 'Saturday - Sunday, 8AM - 12PM' },
        { value: 'weekend-afternoons', label: 'Weekend Afternoons', desc: 'Saturday - Sunday, 12PM - 5PM' },
        { value: 'flexible', label: 'Flexible', desc: 'Available any time with advance notice' }
      ].map((option) => (
        <div key={option.value} className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
          <RadioGroupItem value={option.value} id={option.value} />
          <div className="flex-1">
            <Label htmlFor={option.value} className="font-medium cursor-pointer">
              {option.label}
            </Label>
            <p className="text-sm text-gray-600">{option.desc}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  </div>
);

const InstructorScheduleStep: React.FC<{ data: any; updateData: (field: string, value: any) => void }> = ({ data, updateData }) => (
  <div className="space-y-6">
    <div className="text-center">
      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Clock className="h-8 w-8 text-purple-600" />
      </div>
      <h2 className="text-2xl font-bold text-driveeasy-navy mb-2">What's your teaching schedule?</h2>
      <p className="text-gray-600">Let students know when you're available</p>
    </div>
    
    <RadioGroup value={data.schedule} onValueChange={(value) => updateData('schedule', value)}>
      {[
        { value: 'full-time', label: 'Full Time', desc: 'Available Monday - Friday, 8AM - 6PM' },
        { value: 'part-time-weekdays', label: 'Part Time - Weekdays', desc: 'Available select weekdays, 3PM - 7PM' },
        { value: 'weekends', label: 'Weekends Only', desc: 'Available Saturday - Sunday, 9AM - 6PM' },
        { value: 'flexible', label: 'Flexible Schedule', desc: 'Available various times with advance notice' },
        { value: 'evenings', label: 'Evenings Only', desc: 'Available Monday - Friday, 5PM - 9PM' }
      ].map((option) => (
        <div key={option.value} className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
          <RadioGroupItem value={option.value} id={option.value} />
          <div className="flex-1">
            <Label htmlFor={option.value} className="font-medium cursor-pointer">
              {option.label}
            </Label>
            <p className="text-sm text-gray-600">{option.desc}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  </div>
);