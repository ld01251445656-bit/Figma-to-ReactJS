import { Link } from "react-router-dom";
import imgFeaturedEntryImg from "../assets/Boat.png";
import { Navbar } from "../components/Navbar";
import { EntryImage } from "../components/EntryImage";
import { EntryTitle } from "../components/EntryTitle";
import { EntryContent } from "../sections/EntryContent";
import { MoreFromCategory } from "../sections/MoreFromCategory";
import { Footer } from "../components/Footer";

export default function DesktopSingle() {
  return (
    <div className="bg-[#f8f8f5] flex flex-col">
      {/* MENU thêm */}
      <div className="p-4 flex gap-4">
        <Link to="/blogs">Blog</Link>
        <Link to="/signin">Admin</Link>
        <Link to="/editor">Write</Link>
      </div>

      {/* UI chính */}
      <Navbar />

      <EntryImage
        src={imgFeaturedEntryImg}
        alt="Featured entry image"
        heightClass="h-[640px]"
        roundedClass="rounded-[20px]"
      />

      <EntryTitle
        title="Best place to travel to in Spring"
        category="travel"
        date="Feb 28, 2024"
        author="J. Anderson"
      />

      <EntryContent />
      <MoreFromCategory />
      <Footer />
    </div>
  );
}
