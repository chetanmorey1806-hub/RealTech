import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingWidgets from './components/FloatingWidgets';
import Home from './pages/Home';

/* Everything past the landing page is split out so the first paint stays small. */
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Technologies = lazy(() => import('./pages/Technologies'));
const Training = lazy(() => import('./pages/Training'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Internships = lazy(() => import('./pages/Internships'));
const InternshipDetail = lazy(() => import('./pages/InternshipDetail'));
const Careers = lazy(() => import('./pages/Careers'));
const JobDetail = lazy(() => import('./pages/JobDetail'));
const CorporateTraining = lazy(() => import('./pages/CorporateTraining'));
const Placement = lazy(() => import('./pages/Placement'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const BookDemo = lazy(() => import('./pages/BookDemo'));
const VerifyCertificate = lazy(() => import('./pages/VerifyCertificate'));
const NotFound = lazy(() => import('./pages/NotFound'));
const StudentLogin = lazy(() => import('./pages/student/Auth').then((m) => ({ default: m.StudentLogin })));
const StudentRegister = lazy(() => import('./pages/student/Auth').then((m) => ({ default: m.StudentRegister })));
const StudentDashboard = lazy(() => import('./pages/student/Dashboard'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

const Loading = () => (
  <div className="route-loading" role="status" aria-live="polite">
    <span className="spinner" aria-hidden />
    <span>Loading…</span>
  </div>
);

export default function App() {
  const { pathname } = useLocation();
  // The portal and admin areas run without the marketing footer.
  const bare = pathname.startsWith('/student/dashboard') || pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />

            <Route path="/technologies" element={<Technologies />} />

            <Route path="/training" element={<Training />} />
            <Route path="/training/:slug" element={<CourseDetail />} />

            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />

            <Route path="/internships" element={<Internships />} />
            <Route path="/internships/:slug" element={<InternshipDetail />} />

            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/:slug" element={<JobDetail />} />

            <Route path="/corporate-training" element={<CorporateTraining />} />
            <Route path="/placement" element={<Placement />} />
            <Route path="/testimonials" element={<Testimonials />} />

            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="/book-demo" element={<BookDemo />} />
            <Route path="/verify-certificate" element={<VerifyCertificate />} />

            <Route path="/student/login" element={<StudentLogin />} />
            <Route path="/student/register" element={<StudentRegister />} />
            <Route path="/student/dashboard/*" element={<StudentDashboard />} />
            <Route path="/admin/*" element={<AdminDashboard />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!bare && <Footer />}
      <FloatingWidgets />
    </>
  );
}
