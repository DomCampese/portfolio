import './projects-styles.css';
import { projects } from '@content';
import { Header } from '@components/reusable';
import ProjectImage from './ProjectImage';

const Projects = () => {
  return (
    <div className='content projects-section'>
      <Header>Projects</Header>
      <div className='projects-list'>
        {projects.map(({ title, image, gallery, description, tags, demoUrl, demoLabel = 'Play', githubUrl }, index) => (
          <div className='project-card' key={index}>
            <ProjectImage title={title} image={image} gallery={gallery} />
            <div className='project-text'>
              <h3 className='project-title'>{title}</h3>
              <p className='project-description'>{description}</p>
              {tags && (
                <div className='project-tags'>
                  {tags.map(tag => (
                    <span className='project-tag' key={tag}>{tag}</span>
                  ))}
                </div>
              )}
              <div className='project-links'>
                {demoUrl && (
                  <a href={demoUrl} className='project-link' target='_blank' rel='noreferrer'>
                    {demoLabel}
                  </a>
                )}
                {githubUrl && (
                  <a href={githubUrl} className='project-link' target='_blank' rel='noreferrer'>
                    View code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
