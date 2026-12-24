import { useState } from 'react';

interface ProjectImageProps {
  title: string
  image: string
  gallery?: string[]
}

const ProjectImage = ({ title, image, gallery }: ProjectImageProps) => {
  const [shown, setShown] = useState(image);
  if (!gallery?.length) {
    return <img className='project-image' alt={title} src={image} loading='lazy' />;
  }
  const images = [image, ...gallery];
  return (
    <div>
      <img className='project-image' alt={title} src={shown} loading='lazy' />
      <div className='project-thumbs'>
        {images.map((src, index) => (
          <button
            type='button'
            className={`project-thumb${src === shown ? ' selected' : ''}`}
            key={src}
            onClick={() => setShown(src)}
            aria-label={`${title} screenshot ${index + 1}`}
          >
            <img src={src} alt='' loading='lazy' />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProjectImage;
