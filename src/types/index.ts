export type Role = "student" | "teacher" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  title?: string;
  bio?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: "مبتدئ" | "متوسط" | "متقدم";
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  lessonsCount: number;
  duration: string;
  image: string;
  instructorId: string;
  instructorName: string;
  featured?: boolean;
  popular?: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  type: "فيديو" | "ملف" | "اختبار" | "مباشر";
  isFree?: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  rating: number;
  studentsCount: number;
  coursesCount: number;
  specialties: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  course: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  coursesCount: number;
  color: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
