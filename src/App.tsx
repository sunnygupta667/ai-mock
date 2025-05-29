import { Generate } from "./components/generate";
import About from "./pages/about";
import Contact from "./pages/contact";
import Services from "./pages/services";
import { CreateEditPage } from "./routes/create-edit-page";
import { Dashboard } from "./routes/dashboard";
import { Feedback } from "./routes/feedback";
import { MockInterviewPage } from "./routes/mock-interview-page";
import { MockLoadPage } from "./routes/mock-load-page";
import { SignInPage } from "./routes/sign-in";
import { SignUpPage } from "./routes/sign-up";
import AuthenticationLayout from "@/layouts/auth-layout";
import { MainLayout } from "@/layouts/main-layout";
import ProtectRoutes from "@/layouts/protected-routes";
import { PublicLayout } from "@/layouts/public-layout";
import HomePage from "@/routes/home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* public routes */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
        </Route>

        {/* authentication layout */}
        <Route element={<AuthenticationLayout />}>
          <Route path="/signin/*" element={<SignInPage />} />
          <Route path="/signup/*" element={<SignUpPage />} />
        </Route>

        {/* protected routes */}
        <Route
          element={
            <ProtectRoutes>
              <MainLayout />
            </ProtectRoutes>
          }
        >
          {/* contact page is now protected */}
          <Route path="/contact" element={<Contact />} />

          {/* add all the protect routes */}
          <Route element={<Generate />} path="/generate">
            <Route index element={<Dashboard />} />
            <Route path=":interviewId" element={<CreateEditPage />} />
            <Route path="interview/:interviewId" element={<MockLoadPage />} />
            <Route
              path="interview/:interviewId/start"
              element={<MockInterviewPage />}
            />
            <Route path="feedback/:interviewId" element={<Feedback />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
