'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  Filter, 
  Star, 
  DollarSign, 
  Clock,
  Car,
  User,
  Users,
  Calendar,
  ChevronRight,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useLessonStore, useAuthStore } from '@/store';
import { Instructor, LessonType } from '@/types';
import { searchInstructorsByZip, calculateDistance } from '@/mock/data';

// Mock Map Component
const MockMap: React.FC<{ center: [number, number]; instructors: Instructor[] }> = ({ center, instructors }) => (
  <div className="h-96 bg-gray-100 rounded-lg relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
      {/* Mock map elements */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
        <div className="text-xs font-semibold text-gray-700 mt-1">Your Location</div>
      </div>
      
      {instructors.slice(0, 5).map((instructor, index) => (
        <div
          key={instructor.id}
          className="absolute w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-lg"
          style={{
            top: `${20 + (index * 15)}%`,
            left: `${15 + (index * 12)}%`
          }}
        />
      ))}
    </div>
    
    <div className="absolute bottom-4 left-4 bg-white rounded-lg p-2 shadow-lg">
      <div className="text-xs font-semibold text-gray-700">Map View</div>
      <div className="text-xs text-gray-500">{instructors.length} instructors nearby</div>
    </div>
  </div>
);

export const StudentDashboard: React.FC = () => {
  const [searchZip, setSearchZip] = useState('90210');
  const [selectedFilters, setSelectedFilters] = useState({
    lessonTypes: [] as LessonType[],
    priceRange: [50, 100] as [number, number],
    rating: 0,
    dmvPrep: false,
    vehicleIncluded: true
  });
  const [showFilters, setShowFilters] = useState(false);
  const [searchResults, setSearchResults] = useState<Instructor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const { instructors } = useLessonStore();
  const { user } = useAuthStore();
  
  const lessonTypes: LessonType[] = [
    'behind-the-wheel',
    'dmv-prep', 
    'parallel-parking',
    'highway-driving',
    'night-driving',
    'defensive-driving',
    'teen-education',
    'adult-refresher'
  ];
  
  const handleSearch = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let results = searchInstructorsByZip(searchZip);
    
    // Apply filters
    if (selectedFilters.lessonTypes.length > 0) {
      results = results.filter(instructor => 
        selectedFilters.lessonTypes.some(type => instructor.lessonTypes.includes(type))
      );
    }
    
    results = results.filter(instructor => 
      instructor.hourlyRate >= selectedFilters.priceRange[0] && 
      instructor.hourlyRate <= selectedFilters.priceRange[1]
    );
    
    if (selectedFilters.rating > 0) {
      results = results.filter(instructor => instructor.rating >= selectedFilters.rating);
    }
    
    if (selectedFilters.dmvPrep) {
      results = results.filter(instructor => instructor.dmvPrep);
    }
    
    if (selectedFilters.vehicleIncluded) {
      results = results.filter(instructor => instructor.insured);
    }
    
    // Sort by rating and then by price
    results.sort((a, b) => {
      if (b.rating !== a.rating) {
        return b.rating - a.rating;
      }
      return a.hourlyRate - b.hourlyRate;
    });
    
    setSearchResults(results);
    setIsLoading(false);
  };
  
  useEffect(() => {
    const performInitialSearch = async () => {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let results = searchInstructorsByZip(searchZip);
      
      // Apply filters
      if (selectedFilters.lessonTypes.length > 0) {
        results = results.filter(instructor => 
          selectedFilters.lessonTypes.some(type => instructor.lessonTypes.includes(type))
        );
      }
      
      results = results.filter(instructor => 
        instructor.hourlyRate >= selectedFilters.priceRange[0] && 
        instructor.hourlyRate <= selectedFilters.priceRange[1]
      );
      
      if (selectedFilters.rating > 0) {
        results = results.filter(instructor => instructor.rating >= selectedFilters.rating);
      }
      
      if (selectedFilters.dmvPrep) {
        results = results.filter(instructor => instructor.dmvPrep);
      }
      
      if (selectedFilters.vehicleIncluded) {
        results = results.filter(instructor => instructor.insured);
      }
      
      // Sort by rating and then by price
      results.sort((a, b) => {
        if (b.rating !== a.rating) {
          return b.rating - a.rating;
        }
        return a.hourlyRate - b.hourlyRate;
      });
      
      setSearchResults(results);
      setIsLoading(false);
    };
    
    performInitialSearch();
  }, []);
  
  const toggleLessonType = (type: LessonType) => {
    setSelectedFilters(prev => ({
      ...prev,
      lessonTypes: prev.lessonTypes.includes(type)
        ? prev.lessonTypes.filter(t => t !== type)
        : [...prev.lessonTypes, type]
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
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-driveeasy-navy mb-2">
          Find Your Perfect Driving Instructor
        </h1>
        <p className="text-gray-600">
          Search from {instructors.length}+ certified instructors in your area
        </p>
      </motion.div>
      
      {/* Search Bar */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Enter ZIP code (e.g., 90210)"
                  value={searchZip}
                  onChange={(e) => setSearchZip(e.target.value)}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              
              <Button
                onClick={handleSearch}
                disabled={isLoading}
                className="bg-driveeasy-navy hover:bg-blue-900 h-12 px-8"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Searching...
                  </div>
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Search Instructors
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="h-12 px-6"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {selectedFilters.lessonTypes.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {selectedFilters.lessonTypes.length}
                  </Badge>
                )}
              </Button>
            </div>
            
            {/* Filters */}
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-6 pt-6 border-t space-y-6"
              >
                {/* Lesson Types */}
                <div>
                  <h3 className="font-semibold mb-3">Lesson Types</h3>
                  <div className="flex flex-wrap gap-2">
                    {lessonTypes.map((type) => (
                      <Badge
                        key={type}
                        variant={selectedFilters.lessonTypes.includes(type) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-driveeasy-navy hover:text-white"
                        onClick={() => toggleLessonType(type)}
                      >
                        {type.replace('-', ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {/* Price Range */}
                <div>
                  <h3 className="font-semibold mb-3">
                    Price Range: ${selectedFilters.priceRange[0]} - ${selectedFilters.priceRange[1]}/hour
                  </h3>
                  <Slider
                    value={selectedFilters.priceRange}
                    onValueChange={(value) => setSelectedFilters(prev => ({ ...prev, priceRange: value as [number, number] }))}
                    max={150}
                    min={40}
                    step={5}
                    className="w-full"
                  />
                </div>
                
                {/* Additional Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="dmv-prep"
                      checked={selectedFilters.dmvPrep}
                      onCheckedChange={(checked) => 
                        setSelectedFilters(prev => ({ ...prev, dmvPrep: checked as boolean }))
                      }
                    />
                    <Label htmlFor="dmv-prep">DMV Test Prep</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vehicle-included"
                      checked={selectedFilters.vehicleIncluded}
                      onCheckedChange={(checked) => 
                        setSelectedFilters(prev => ({ ...prev, vehicleIncluded: checked as boolean }))
                      }
                    />
                    <Label htmlFor="vehicle-included">Vehicle Included</Label>
                  </div>
                  
                  <div>
                    <Label htmlFor="min-rating">Minimum Rating</Label>
                    <Select
                      value={selectedFilters.rating.toString()}
                      onValueChange={(value) => 
                        setSelectedFilters(prev => ({ ...prev, rating: parseFloat(value) }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Any Rating</SelectItem>
                        <SelectItem value="4.5">4.5+ Stars</SelectItem>
                        <SelectItem value="4.7">4.7+ Stars</SelectItem>
                        <SelectItem value="4.9">4.9+ Stars</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
      
      {/* Map and Results */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Map */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Instructors Near You
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MockMap 
                center={[34.0522, -118.2437]} // Los Angeles coordinates
                instructors={searchResults}
              />
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Search Results */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Search Results</span>
                <Badge variant="secondary">
                  {searchResults.length} instructors found
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <div className="text-center py-8">
                    <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No instructors found in your area</p>
                    <p className="text-sm text-gray-400">Try adjusting your filters or ZIP code</p>
                  </div>
                ) : (
                  searchResults.map((instructor) => (
                    <motion.div
                      key={instructor.id}
                      whileHover={{ scale: 1.02 }}
                      className="border rounded-lg p-4 hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={instructor.avatar} />
                          <AvatarFallback className="bg-driveeasy-navy text-white">
                            {instructor.firstName[0]}{instructor.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-driveeasy-navy">
                                {instructor.firstName} {instructor.lastName}
                              </h3>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex items-center">
                                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                  <span className="text-sm font-medium">{instructor.rating}</span>
                                </div>
                                <span className="text-sm text-gray-500">
                                  ({instructor.reviewCount} reviews)
                                </span>
                                <span className="text-sm text-gray-500">
                                  • {calculateDistance(searchZip, instructor.serviceAreas[0])} mi
                                </span>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className="font-bold text-driveeasy-navy">
                                ${instructor.hourlyRate}/hr
                              </div>
                              <Button size="sm" className="mt-1">
                                View Profile
                                <ChevronRight className="h-3 w-3 ml-1" />
                              </Button>
                            </div>
                          </div>
                          
                          <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                            {instructor.bio}
                          </p>
                          
                          <div className="flex flex-wrap gap-1 mt-3">
                            {instructor.lessonTypes.slice(0, 3).map((type) => (
                              <Badge key={type} variant="outline" className="text-xs">
                                {type.replace('-', ' ')}
                              </Badge>
                            ))}
                            {instructor.lessonTypes.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{instructor.lessonTypes.length - 3} more
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Car className="h-3 w-3" />
                              {instructor.vehicleInfo.make} {instructor.vehicleInfo.model}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {instructor.totalStudents} students
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {instructor.totalHours}+ hours
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};