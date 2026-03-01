/** News & notices data */

export interface Notice {
  id: number;
  title: string;
  date: string;
  category: string;
  description: string;
}

export const notices: Notice[] = [
  {
    id: 1,
    title: "Admissions Open for 2026-27 Session",
    date: "2026-02-15",
    category: "Admissions",
    description:
      "We are excited to announce that admissions are now open for the 2026-27 academic session. Apply early to secure your child's place at Angel's World International Academy.",
  },
  {
    id: 2,
    title: "Annual Sports Day 2026",
    date: "2026-03-10",
    category: "Events",
    description:
      "Join us for our Annual Sports Day on March 10th. Students from all grades will participate in a variety of athletic events. Parents are welcome to attend and cheer!",
  },
  {
    id: 3,
    title: "Science Exhibition – March 2026",
    date: "2026-03-22",
    category: "Academic",
    description:
      "Our annual Science Exhibition showcases innovative student projects across Physics, Chemistry, and Biology. Visitors from partner schools are invited to attend.",
  },
  {
    id: 4,
    title: "Parent-Teacher Meeting Scheduled",
    date: "2026-02-28",
    category: "General",
    description:
      "A parent-teacher meeting is scheduled for the last week of February. Please check with your child's class teacher for the exact date and time slot.",
  },
  {
    id: 5,
    title: "Holiday Notice: National Day",
    date: "2026-03-01",
    category: "Holiday",
    description:
      "The school will remain closed on March 1st in observance of National Day. Classes will resume on March 2nd as per the regular schedule.",
  },
  {
    id: 6,
    title: "New Computer Lab Inauguration",
    date: "2026-02-20",
    category: "Infrastructure",
    description:
      "We are proud to announce the inauguration of our new state-of-the-art Computer Lab equipped with the latest hardware and learning software for all students.",
  },
];
