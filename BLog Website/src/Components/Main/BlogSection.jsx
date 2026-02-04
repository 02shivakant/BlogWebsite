import BlogCard from "./BlogCard";
import "./BlogSection.css";

const BlogSection = ({ title, blogs }) => {
  return (
    <section className="blog-section">
      <div className="section-header">
        <h2>{title}</h2>
        <button className="see-more">See More →</button>
      </div>

      <div className="blog-grid">
        {blogs.map((blog, index) => (
          <BlogCard
            key={index}
            image={blog.image}
            title={blog.title}
            desc={blog.desc}
          />
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
