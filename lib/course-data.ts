import shunyaImg from '@assets/generated_images/shunya_glowing_circuit_diagram.png';
import chakraImg from '@assets/generated_images/chakra_robot_arm_blueprint.png';
import yantraImg from '@assets/generated_images/yantra_iot_network_diagram.png';
import anantaImg from '@assets/generated_images/ananta_sensor_array_system.png';
import garudaImg from '@assets/generated_images/garuda_drone_technical_blueprint.png';
import { StaticImageData } from 'next/image';

export interface Course {
  id: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  image: StaticImageData;
  level: string;
  duration: string;
  topics: string[];
}

export const courses: Course[] = [
  {
    id: 'shunya',
    code: 'SHUNYA_01',
    name: 'Paper Circuits',
    tagline: 'Light up your creativity',
    description: 'Discover the magic of electricity through hands-on paper circuit projects. Learn the fundamentals of electrical engineering while creating glowing LED artworks.',
    image: shunyaImg,
    level: 'Beginner',
    duration: '8 weeks',
    topics: ['Basic Electronics', 'LED Circuits', 'Conductivity', 'Creativity'],
  },
  {
    id: 'chakra',
    code: 'CHAKRA_02',
    name: 'Robotics Fundamentals',
    tagline: 'Build your first robot',
    description: 'Enter the world of robotics by building and programming your own robotic arm. Master mechanical design, servo control, and basic automation.',
    image: chakraImg,
    level: 'Intermediate',
    duration: '10 weeks',
    topics: ['Mechanical Design', 'Servo Motors', 'Programming', 'Automation'],
  },
  {
    id: 'yantra',
    code: 'YANTRA_03',
    name: 'IoT Networks',
    tagline: 'Connect everything',
    description: 'Explore the Internet of Things by creating connected devices that communicate wirelessly. Build smart home projects and learn network protocols.',
    image: yantraImg,
    level: 'Intermediate',
    duration: '12 weeks',
    topics: ['WiFi/Bluetooth', 'Sensors', 'Data Transmission', 'Cloud Integration'],
  },
  {
    id: 'ananta',
    code: 'ANANTA_04',
    name: 'Advanced Sensors',
    tagline: 'Sense the invisible',
    description: 'Dive deep into sensor technology and data collection. Create sophisticated monitoring systems that detect temperature, motion, light, and more.',
    image: anantaImg,
    level: 'Advanced',
    duration: '10 weeks',
    topics: ['Sensor Arrays', 'Data Analysis', 'Smart Systems', 'Real-time Monitoring'],
  },
  {
    id: 'garuda',
    code: 'GARUDA_05',
    name: 'Drone Engineering',
    tagline: 'Take flight with tech',
    description: 'Design, build, and program your own autonomous drone. Master flight mechanics, GPS navigation, and aerial robotics in this advanced course.',
    image: garudaImg,
    level: 'Advanced',
    duration: '14 weeks',
    topics: ['Flight Mechanics', 'GPS Navigation', 'Autonomous Systems', 'Safety Protocols'],
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image?: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    role: 'Student, Age 14',
    quote: "Building my first robot in Chakra was mind-blowing! I never thought I could create something that moves on its own. BlackMonkey made robotics so easy to understand.",
    rating: 5,
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    role: 'Parent',
    quote: "My daughter went from zero coding knowledge to building IoT projects in just 3 months. The hands-on approach at BlackMonkey is incredible. Worth every penny!",
    rating: 5,
  },
  {
    id: '3',
    name: 'Ananya Patel',
    role: 'Student, Age 16',
    quote: "The Garuda drone course was challenging but amazing. I learned so much about engineering, programming, and teamwork. Now I want to study aerospace engineering!",
    rating: 5,
  },
  {
    id: '4',
    name: 'Vikram Singh',
    role: 'Educator',
    quote: "BlackMonkey's curriculum is perfectly designed for young learners. The progression from simple circuits to complex systems builds real confidence and skills.",
    rating: 5,
  },
  {
    id: '5',
    name: 'Meera Reddy',
    role: 'Student, Age 12',
    quote: "Paper circuits was so fun! I made LED greeting cards for my family. Now I understand how electricity works and I'm excited to learn more.",
    rating: 5,
  },
  {
    id: '6',
    name: 'Amit Verma',
    role: 'Parent',
    quote: "The instructors are patient, knowledgeable, and genuinely care about each student's progress. My son has found his passion thanks to BlackMonkey.",
    rating: 5,
  },
];

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export const stats: Stat[] = [
  {
    id: 'students',
    label: 'Students Empowered',
    value: 2500,
    suffix: '+',
    description: 'Young innovators trained',
  },
  {
    id: 'projects',
    label: 'Projects Built',
    value: 5000,
    suffix: '+',
    description: 'Hands-on creations',
  },
  {
    id: 'satisfaction',
    label: 'Satisfaction Rate',
    value: 98,
    suffix: '%',
    description: 'Happy parents & students',
  },
  {
    id: 'success',
    label: 'Competition Winners',
    value: 150,
    suffix: '+',
    description: 'Award-winning students',
  },
];
