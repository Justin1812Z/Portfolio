import React from "react";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../utils";

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source, status },
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.imageWrapper}>
          <img
            src={getImageUrl(imageSrc)}
            alt={`Screenshot of the ${title} project`}
            className={styles.image}
          />
          {status && <span className={styles.status}>{status}</span>}
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.footer}>
        <ul className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <li key={id} className={styles.skill}>
                {skill}
              </li>
            );
          })}
        </ul>
        <div className={styles.links}>
          {demo && (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={demo}
              className={styles.link}
            >
              Demo
            </a>
          )}
          {source && (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={source}
              className={styles.link}
            >
              Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
