import { CalendarDays, User } from "lucide-react";
import blogsData from "../data/Blogsdata";
import { Link } from "react-router-dom";

const Blogs = () => {
  const blogs = blogsData;

  const recentBlogs = blogs.slice(0, 3);

  return (
    <section className="bg-gradient-to-b from-white to-yellow-50 min-h-screen py-16 px-6 pt-36 md:px-20 text-gray-800">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 data-aos="fade-down" className="text-4xl md:text-5xl font-bold text-gray-600 mb-4">
          Our <span className="text-yellow-500">Blog</span>
        </h2>
        <p data-aos="fade-up" className="text-gray-600 leading-relaxed text-lg">
          Read the latest stories, tips, and updates from Foodly — your trusted
          food delivery partner.
        </p>
      </div>


    
        <div className="md:col-span-3 grid md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
             <Link
                  to={`/blogs/${blog.id}`}
                  key={blogs.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
              data-aos="fade-up"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-56 object-cover transform group-hover:scale-105 transition duration-500"
              />

              <div className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-yellow-500 transition duration-300">
                  {blog.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {blog.detail.substring(0, 120)}...
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mt-4">
                  <div className="flex items-center space-x-2">
                    <User size={16} />
                    <span>{blog.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CalendarDays size={16} />
                    <span>{blog.date}</span>
                  </div>
                </div>

                <Link
                  to={`/blogs/${blog.id}`}
                  className="inline-block mt-4 text-yellow-500 hover:text-yellow-600 font-medium"
                >
                  Read More →
                </Link>
              </div>
           </Link>
          ))}
        </div>

      

    </section>
  );
};

export default Blogs;
