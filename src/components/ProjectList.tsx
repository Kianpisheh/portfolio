import { projects } from "@/data/projects";

import styles from "./ProjectList.module.css";

import ProjectCard from "./ProjectCard";

export default function ProjectList() {
    return (
        <section className={styles.projectSection}>
            <p className="sectionTitle">Projects</p>

            <div className={styles.projectGrid}>
                {projects.map((p, i) => (
                    <ProjectCard key={i} data={p} />
                ))}
            </div>
        </section>
    );
}
