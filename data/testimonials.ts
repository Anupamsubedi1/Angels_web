/** Testimonials data */

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Parent of Grade 5 Student",
    quote:
      "Angel's World International Academy has been an incredible journey for my daughter. The teachers are dedicated, the curriculum is comprehensive, and the school environment truly supports holistic development.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    rating: 5,
  },
  {
    id: 2,
    name: "Rajesh Karki",
    role: "Parent of Grade 8 Student",
    quote:
      "We chose this school for its excellent academic reputation, and it has exceeded our expectations. My son has grown both academically and personally. The extracurricular programs are fantastic.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    rating: 5,
  },
  {
    id: 3,
    name: "Anita Thapa",
    role: "Parent of Nursery Student",
    quote:
      "The early years program is wonderful. My child looks forward to going to school every day. The caring staff and engaging activities make all the difference. Highly recommended!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
    rating: 5,
  },
];
