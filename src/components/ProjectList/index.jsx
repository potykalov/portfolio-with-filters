/* ProjectList (компонент без состояния): 
отвечает исключительно за отображение списка карточек проектов, 
которые он получает от родительского компонента. */

import "./ProjectList.css";

export default function ProjectList({ projects }) {
  return (
    <div className="gallery">
      {projects.map((project, i) => (
        <img
          className="gallery__image"
          key={i}
          src={project.img}
          alt={project.category}
        />
      ))}
    </div>
  );
}
