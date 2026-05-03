/* eslint-disable @next/next/no-img-element */
"use client";

import { useRouter } from "next/navigation";

import styles from "./ProjectCard.module.css";

export type Project = {
    id: string | number;
    title: string;
    description: string;
    image_src?: string;
    paper_link?: string;
};

type Props = {
    data: Project;
};

export default function ProjectCard({ data }: Props) {
    const router = useRouter();

    const { title, description, id, image_src } = data;

    return (
        <div
            className={styles.projectContainer}
            onClick={() => router.push(`/projects/${id}`)}
        >
            <div className={styles.projHeader}>
                <div className={styles.projTitleContainer}>
                    <svg width={9} height={22}>
                        <rect width={9} height={22} fill={"#FF3E3E"} />
                    </svg>

                    <p className={styles.projTitle}>{title}</p>
                </div>

                <p className={styles.projHeaderDescription}>{description}</p>
            </div>

            {image_src && (
                <div className={styles.projPreview}>
                    <img
                        className={styles.projImage}
                        src={image_src}
                        alt={title}
                    />
                </div>
            )}
        </div>
    );
}
