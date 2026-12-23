import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ReactGA from 'react-ga4';
import Layout from './components/Layout';
import Home from './pages/Home';
import Features from './pages/Features';
import Usecases from './pages/Usecases';
import UsecaseStopManagingScatteredTasks from './pages/UsecaseStopManagingScatteredTasks';
import Insight from './pages/Insight';
import InsightArticle1 from './pages/InsightArticle1';
import InsightArticle2 from './pages/InsightArticle2';
import InsightArticle3 from './pages/InsightArticle3';
import InsightArticle4 from './pages/InsightArticle4';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import TaskTracking from './pages/TaskTracking';
import WorkflowManagement from './pages/WorkflowManagement';
import EmployeeManagement from './pages/EmployeeManagement';
import TeamManagement from './pages/TeamManagement';

// Initialize Google Analytics
ReactGA.initialize('G-BF7T9BVYMT');

// Track pageviews on route change
function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: location.pathname + location.search });
  }, [location]);

  return null;
}

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AnalyticsTracker />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/usecases" element={<Usecases />} />
            <Route path="/usecases/stop-managing-tasks-across-email-whatsapp-excel-notes" element={<UsecaseStopManagingScatteredTasks />} />
            <Route path="/usecases/stop-scattered-tasks" element={<UsecaseStopManagingScatteredTasks />} />
            <Route path="/insight" element={<Insight />} />
            <Route path="/insight/thepsychologyofwork" element={<Insight />} />
            <Route path="/insight/thepsychologyofwork/not-bad-at-managing-work" element={<InsightArticle1 />} />
            <Route path="/insight/thepsychologyofwork/deciding-where-to-begin" element={<InsightArticle2 />} />
            <Route path="/insight/thepsychologyofwork/ill-do-it-later" element={<InsightArticle3 />} />
            <Route path="/insight/thepsychologyofwork/why-we-wait-for-a-follow-up" element={<InsightArticle4 />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/task-tracking-application" element={<TaskTracking />} />
            <Route path="/workflow-management-software" element={<WorkflowManagement />} />
            <Route path="/employee-task-management-software" element={<EmployeeManagement />} />
            <Route path="/team-task-management-software" element={<TeamManagement />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </QueryClientProvider>
  );
}

