import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { HomePage } from './pages/public/HomePage';
import { PageTemplate } from './pages/public/PageTemplate';
import { PortalTemplate } from './pages/portal/PortalTemplate';

const publicPages = [
  { slug: 'about-school', title: 'About School', description: 'Ann Noor Public School provides value-based foundational learning with modern pedagogy.' },
  { slug: 'vision-mission', title: 'Vision & Mission', description: 'To nurture disciplined, ethical and tech-enabled learners.' },
  { slug: 'director-message', title: 'Director Message', description: 'A message from Dr. Ahtesham Ali focused on character and excellence.' },
  { slug: 'facilities', title: 'Facilities', description: 'Smart classrooms, safety-first campus, activity zones, and digital resources.' },
  { slug: 'gallery', title: 'Gallery', description: 'Campus life, events, and student achievements.' },
  { slug: 'teachers', title: 'Teachers', description: 'Qualified faculty with professional development culture.' },
  { slug: 'admissions', title: 'Admissions', description: 'Simple digital admission flow with counselling support.' },
  { slug: 'courses', title: 'Courses', description: 'Structured curriculum from Nursery to Grade 1.' },
  { slug: 'events', title: 'Events', description: 'Calendar of academic and co-curricular events.' },
  { slug: 'blog', title: 'Blog', description: 'Educational insights and school updates.' },
  { slug: 'news', title: 'News', description: 'Latest announcements and press mentions.' },
  { slug: 'contact', title: 'Contact', description: 'Reach us at Jamila Complex, Wanjra.' },
  { slug: 'faq', title: 'FAQ', description: 'Answers to common parent and student questions.' },
  { slug: 'careers', title: 'Careers', description: 'Join our mission-driven education team.' },
  { slug: 'privacy-policy', title: 'Privacy Policy', description: 'How ANPS handles and protects data.' },
];

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        {publicPages.map((page) => (
          <Route key={page.slug} path={`/${page.slug}`} element={<PageTemplate {...page} />} />
        ))}
        <Route path="/student-portal" element={<PortalTemplate title="Student Portal" widgets={['Attendance', 'Homework', 'Assignments', 'AI Doubt Solver', 'Results', 'Fees']} />} />
        <Route path="/teacher-portal" element={<PortalTemplate title="Teacher Portal" widgets={['Class Management', 'Attendance Marking', 'Homework Upload', 'Exam Creation', 'Grading', 'Announcements']} />} />
        <Route path="/admin-portal" element={<PortalTemplate title="Admin Portal" widgets={['User Management', 'Fee Reports', 'Result Generation', 'Timetable Builder', 'Blog CMS', 'AI Insights']} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
