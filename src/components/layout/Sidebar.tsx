'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Car, 
  User, 
  Calendar, 
  MessageCircle, 
  DollarSign,
  Settings,
  Home,
  Search,
  Users,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const pathname = usePathname();
  const { user } = useAuthStore();
  
  const studentNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/search', label: 'Find Instructors', icon: Search },
    { href: '/lessons', label: 'My Lessons', icon: Calendar },
    { href: '/messages', label: 'Messages', icon: MessageCircle },
  ];
  
  const instructorNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/schedule', label: 'Schedule', icon: Calendar },
    { href: '/earnings', label: 'Earnings', icon: DollarSign },
    { href: '/students', label: 'Students', icon: Users },
    { href: '/messages', label: 'Messages', icon: MessageCircle },
  ];
  
  const navItems = user?.role === 'instructor' ? instructorNavItems : studentNavItems;
  
  const sidebarVariants = {
    hidden: { x: -300, opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: -300, opacity: 0 }
  };
  
  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>
      
      {/* Sidebar */}
      <AnimatePresence>
        {open && (
          <motion.aside
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 z-50 h-full w-64 bg-white border-r shadow-lg md:relative md:z-auto md:shadow-none"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex h-16 items-center justify-between border-b px-6">
                <Link href="/" className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-driveeasy-navy text-white">
                    <Car className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-bold text-driveeasy-navy">DriveEasy</span>
                </Link>
                <button
                  onClick={onClose}
                  className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                >
                  ×
                </button>
              </div>
              
              {/* Navigation */}
              <nav className="flex-1 space-y-1 p-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  
                  return (
                    <Link key={item.href} href={item.href} onClick={onClose}>
                      <motion.div
                        whileHover={{ scale: 1.02, x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                          isActive
                            ? "bg-driveeasy-navy text-white shadow-sm"
                            : "text-gray-600 hover:bg-gray-100 hover:text-driveeasy-navy"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute right-2 h-2 w-2 rounded-full bg-driveeasy-yellow"
                          />
                        )}
                      </motion.div>
                    </Link>
                  );
                })}
              </nav>
              
              {/* Bottom Section */}
              <div className="border-t p-4">
                <Link href="/settings" onClick={onClose}>
                  <motion.div
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-driveeasy-navy transition-all duration-200"
                  >
                    <Settings className="h-5 w-5" />
                    <span className="font-medium">Settings</span>
                  </motion.div>
                </Link>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};