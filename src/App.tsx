import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Notices } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import Auth from "@/pages/auth/Auth";

/** Short addresses such as /signup open the matching form, keeping the rest of the query. */
const Mode = ({ mode }: { mode: string }) => {
  const params = new URLSearchParams(useLocation().search);
  params.set("mode", mode);
  return <Navigate to={`/?${params}`} replace />;
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Auth />} />
      <Route path="/login" element={<Mode mode="login" />} />
      <Route path="/signup" element={<Mode mode="signup" />} />
      <Route path="/forgot" element={<Mode mode="forgot" />} />
      <Route path="/blacklink" element={<Mode mode="blacklink" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Toaster />
    <Notices />
  </BrowserRouter>
);

export default App;
