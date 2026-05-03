/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import { projects } from "@/data/projects";

import styles from "./page.module.css";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const pid = Number(id);
    const project = projects[pid];

    return {
        title: project.title,
        description: project.summary,
        openGraph: {
            title: project.title,
            description: project.summary,
            url: `https://kianpisheh.com/projects/${pid}`,
            images: [
                {
                    url: `https://kianpisheh.com${project.image_src}`,
                    width: 1200,
                    height: 630,
                },
            ],
        },
    };
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const pid = Number(id);

    const { paper_link, title, summary, image_src, proj_sections } =
        projects[pid];

    return (
        <div className={styles.projDetailContainer}>
            <div className={styles.projDetailInner}>
                <div className={styles.projSectionContainer} key={126352176}>
                    <div className={styles.projDetailTitleContainer}>
                        <p className={styles.projDetailTitle}>{title}</p>
                    </div>
                    <div className={styles.projDetailPreview}>
                        <img
                            className={styles.projDetailImage}
                            src={image_src}
                            alt="SAHARA Project"
                        ></img>
                    </div>
                    <div className={styles.paperLinkContainer}>
                        <a href={projects[pid]["paper_link"]}>
                            <img
                                className={styles.pdfBtn}
                                src={"/pdf-btn.svg"}
                            ></img>
                        </a>
                        {paper_link === "under_review" && (
                            <p className={styles.paperLinkText}>
                                (under review)
                            </p>
                        )}
                    </div>
                    <p className={styles.projDetailSummary}>{summary}</p>
                </div>
                {proj_sections.map((data, idx) => (
                    <div className={styles.projSectionContainer} key={idx}>
                        <div className={styles.projDetailTitleContainer}>
                            <p className={styles.projDetailTitle}>
                                {data["title"]}
                            </p>
                        </div>
                        <div className={styles.projDetailPreview}>
                            <img
                                className={styles.projDetailImage}
                                src={data["image_src"]}
                                alt="Project Image"
                            ></img>
                        </div>
                        <p className={styles.projDetailSummary}>
                            {data["description"]}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
