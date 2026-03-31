import { Link } from "react-router-dom";

<Link to="/signin" className="bg-blue-500 text-white px-4 py-2 rounded">
  Sign In
</Link>;
const Blog = () => {
  const blogs = [
    { id: 1, title: "Post 1" },
    { id: 2, title: "Post 2" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold mb-6">Blog</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <Link
            key={blog.id}
            to={`/blog/${blog.id}`}
            className="bg-white rounded-xl shadow overflow-hidden block hover:scale-105 transition"
          >
            <img
              src="https://picsum.photos/400/250"
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-medium">{blog.title}</h2>
            </div>
          </Link>
        ))}
      </div>

      {/* Button đi tới editor */}
      <div className="mt-6">
        <Link to="/editor" className="bg-black text-white px-4 py-2 rounded">
          Create Blog
        </Link>
      </div>
    </div>
  );
};

export default Blog;
