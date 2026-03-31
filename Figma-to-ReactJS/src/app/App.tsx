import DesktopSingle from "../imports/DesktopSingle";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Blog from "../pages/blog/Blog";
import BlogDetail from "../pages/blog/BlogDetail";
import BlogEditor from "../pages/blog/BlogEditor";
import SignIn from "../pages/auth/SignIn";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ Home page = DesktopSingle */}
        <Route path="/" element={<DesktopSingle />} />

        {/* ✅ Các trang khác */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/editor" element={<BlogEditor />} />
        <Route path="/signin" element={<SignIn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
