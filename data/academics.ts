/** Academic programs data */

export interface AcademicProgram {
  id: number;
  title: string;
  grades: string;
  description: string;
  highlights: string[];
  icon: string;
}

export const academicPrograms: AcademicProgram[] = [
  {
    id: 1,
    title: "Nursery",
    grades: "Pre-Nursery & Nursery",
    description:
      "A nurturing environment where young learners develop foundational skills through play-based and activity-driven learning. Our early years program fosters curiosity, creativity, and social skills.",
    highlights: [
      "Play-based learning",
      "Motor skill development",
      "Creative arts & storytelling",
      "Social interaction activities",
    ],
    icon: "🎨",
  },
  {
    id: 2,
    title: "Primary",
    grades: "Grade 1 – Grade 5",
    description:
      "Building a strong academic foundation through an engaging curriculum that balances core subjects with extracurricular exploration. Students develop critical thinking, literacy, and numeracy skills.",
    highlights: [
      "English & Mathematics focus",
      "Science exploration",
      "Sports & physical education",
      "Technology integration",
    ],
    icon: "📚",
  },
  {
    id: 3,
    title: "Lower Secondary",
    grades: "Grade 6 – Grade 8",
    description:
      "Preparing students for higher academics with a comprehensive curriculum that promotes analytical thinking, research skills, and leadership. Students begin to specialize based on their interests.",
    highlights: [
      "Advanced subject streams",
      "Project-based learning",
      "Leadership programs",
      "Inter-school competitions",
    ],
    icon: "🔬",
  },
  {
    id: 4,
    title: "Secondary",
    grades: "Grade 9 – Grade 10",
    description:
      "A rigorous academic program designed to prepare students for board examinations and future higher education. Emphasis on subject mastery, exam readiness, and career guidance.",
    highlights: [
      "Board exam preparation",
      "Career counseling",
      "Advanced labs & practicals",
      "Scholarship guidance",
    ],
    icon: "🎓",
  },
];
