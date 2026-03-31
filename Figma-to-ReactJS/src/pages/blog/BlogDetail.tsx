import { useParams } from "react-router-dom";

const BlogDetail = () => {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto p-10">
      <h1 className="text-2xl font-bold">Blog Detail {id}</h1>
    </div>
  );
};

export default BlogDetail;
