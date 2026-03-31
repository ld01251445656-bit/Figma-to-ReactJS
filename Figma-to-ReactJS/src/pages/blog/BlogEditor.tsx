const BlogEditor = () => {
  return (
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-2xl font-bold mb-4">Create Blog</h1>

      <input placeholder="Title" className="w-full border p-2 mb-4" />

      <textarea placeholder="Content" className="w-full border p-2 h-40" />

      <button className="mt-4 bg-black text-white px-4 py-2 rounded">
        Save
      </button>
    </div>
  );
};

export default BlogEditor;
