import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import RequireAuth from './components/RequireAuth';
import AuthProvider from './lib/auth/AuthProvider';
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import ExploreIdeas from './pages/ExploreIdeas';
import HowItWorks from './pages/HowItWorks';
import Pricing from './pages/Pricing';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import NotFound from './pages/NotFound';

// The logged-in app (/app/...) loads separately, so the public site stays fast.
const AppLayout = lazy(() => import('./app/AppLayout'));
const Dashboard = lazy(() => import('./app/pages/Dashboard'));
const Chat = lazy(() => import('./app/pages/Chat'));
const IdeaBox = lazy(() => import('./app/pages/IdeaBox'));
const Roadmaps = lazy(() => import('./app/pages/Roadmaps'));
const Validate = lazy(() => import('./app/pages/Validate'));
const Estimate = lazy(() => import('./app/pages/Estimate'));
const BusinessPlan = lazy(() => import('./app/pages/BusinessPlan'));
const Marketing = lazy(() => import('./app/pages/Marketing'));
const Funding = lazy(() => import('./app/pages/Funding'));
const Learn = lazy(() => import('./app/pages/Learn'));
const Profile = lazy(() => import('./app/pages/Profile'));
const Billing = lazy(() => import('./app/pages/Billing'));
const Settings = lazy(() => import('./app/pages/Settings'));

function Loading() {
  return <div style={{ minHeight: '100vh', background: '#07060f' }} aria-busy="true"></div>;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <ScrollToTop />
      <Suspense fallback={<Loading />}>
        <Routes>
          {/* Public site: with navbar + footer */}
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/explore" element={<ExploreIdeas />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Auth pages: full screen, no navbar/footer */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Main app: only for logged-in users (open to everyone in preview mode) */}
          <Route
            path="/app"
            element={
              <RequireAuth>
                <AppLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="chat" element={<Chat />} />
            <Route path="ideas" element={<IdeaBox />} />
            <Route path="roadmaps" element={<Roadmaps />} />
            <Route path="validate" element={<Validate />} />
            <Route path="estimate" element={<Estimate />} />
            <Route path="business-plan" element={<BusinessPlan />} />
            <Route path="marketing" element={<Marketing />} />
            <Route path="funding" element={<Funding />} />
            <Route path="learn" element={<Learn />} />
            <Route path="profile" element={<Profile />} />
            <Route path="billing" element={<Billing />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Dashboard />} />
          </Route>
        </Routes>
      </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;