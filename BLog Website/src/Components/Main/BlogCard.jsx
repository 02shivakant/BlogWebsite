import "./BlogCard.css";

const BlogCard = ({ image, title, desc }) => {
  return (
    <div className="blog-card">
      <img src={image} alt={title} />
      <div className="blog-content">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
};

export default BlogCard;
