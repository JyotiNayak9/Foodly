import { useParams, Link } from "react-router-dom";
import { CalendarDays, User } from "lucide-react";
import img from "../assets/images/about.jpg";
import BlogData from "../data/Blogsdata"


const BlogDetails = () => {
  const { id } = useParams();
  const blogs = BlogData;
  const blog = blogs.find((b) => b.id === parseInt(id || "0"));

  const recentBlogs = blogs.slice(0, 3);
  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Blog not found.
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-yellow-50 py-16 px-6 pt-36 md:px-20 text-gray-800 grid grid-cols-3">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden md:col-span-2">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-72 object-cover"
        />
        <div className="p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-600 mb-4">
            {blog.title}
          </h1>

          <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
            <div className="flex items-center space-x-2">
              <User size={16} />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <CalendarDays size={16} />
              <span>{blog.date}</span>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {blog.info}
          </p>

          {blog.highlights && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-yellow-500 mb-2">
                Highlights:
              </h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                {blog.highlights.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 text-center border-t pt-6">
            <p className="text-gray-700 mb-3">
              Enjoyed reading? Order your favorite dish now and taste the story
              yourself!
            </p>
           
          </div>
        </div>
      </div>

      <aside className="md:col-span-1 bg-white shadow-md rounded-2xl pl-8 h-fit">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Recent Blogs
        </h3>

        <div className="space-y-4">
          {recentBlogs.map((blog) => (
            <Link
              to={`/blogs/${blog.id}`}
              key={blog.id}
              className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-lg transition"
            >
              <img
                src={blog.image}
                className="w-14 h-14 rounded-lg object-cover"
              />
              <div>
                <p className="font-medium text-gray-700">{blog.title}</p>
                <span className="text-xs text-gray-500">{blog.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </aside>
    </section>
  );
};

export default BlogDetails;
