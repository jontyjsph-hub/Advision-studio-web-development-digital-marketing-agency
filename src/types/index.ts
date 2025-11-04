export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  url: string;
  description: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface CaseStudy {
  id: number;
  title: string;
  category: string;
  problem: string;
  strategy: string;
  result: string;
  image: string;
  metrics: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}
