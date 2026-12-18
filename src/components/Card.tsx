export interface CardImage {
  src: string;
  alt: string;
}

interface CardProps {
  title: string;
  date?: string;
  description: string;
  tags?: string[];
  link?: string;
  linkText?: string;
  image?: CardImage;
  demoLink?: string;
  demoLinkText?: string;
}

const Card = ({
  title,
  date,
  description,
  tags,
  link,
  linkText,
  image,
  demoLink,
  demoLinkText,
}: CardProps) => {
  return (
    <div className={`card ${image ? 'card-has-image' : ''}`}>
      {image && (
        <div className="card-image">
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        </div>
      )}

      <h3 className="card-title">{title}</h3>
      {date && <p className="card-date">{date}</p>}
      <p className="card-description">{description}</p>

      {tags && tags.length > 0 && (
        <div className="card-tags">
          {tags.map((tag, index) => (
            <span key={index} className="card-tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      {(demoLink || link) && (
        <div className="card-links">
          {demoLink && (
            <a href={demoLink} target="_blank" rel="noopener noreferrer" className="card-link">
              {demoLinkText || 'Live Demo'} →
            </a>
          )}
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="card-link">
              {linkText || 'View Project'} →
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default Card;
