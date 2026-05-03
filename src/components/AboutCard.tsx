/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

import styles from "./AboutCard.module.css";

export default function AboutCard() {
    const [profileHovered, setProfileHovered] = useState(false);

    return (
        <div className={styles.aboutSection}>
            <p className="sectionTitle">ABOUT</p>

            <div className={styles.aboutContent}>
                <p className={styles.aboutDescription}>
                    I am a PhD candidate in Computer Science at the{" "}
                    <span className={styles.aboutEmph}>
                        <a
                            className={styles.aboutTextLink}
                            href="https://web.cs.toronto.edu/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            University of Toronto
                        </a>
                    </span>
                    , working under the supervision of Prof.{" "}
                    <span className={styles.aboutEmph}>
                        <a
                            className={styles.aboutTextLink}
                            href="https://www.cs.toronto.edu/~khai/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Khai Truong
                        </a>
                    </span>{" "}
                    in the{" "}
                    <span className={styles.aboutEmph}>
                        <a
                            className={styles.aboutTextLink}
                            href="https://www.dgp.toronto.edu/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Dynamic Graphics Project (DGP)
                        </a>
                    </span>{" "}
                    lab. My research lies at the intersection of ubiquitous
                    computing and applied machine learning, focusing on
                    intelligent systems for real-world applications.
                </p>

                <div
                    className={styles.aboutProfileImage}
                    onMouseEnter={() => setProfileHovered(true)}
                    onMouseLeave={() => setProfileHovered(false)}
                >
                    <img
                        id="profile-pic"
                        src={
                            profileHovered ? "/profile-red.png" : "/profile.png"
                        }
                        alt="profile"
                    />

                    <div className={styles.contactIconsContainer}>
                        <a
                            href="https://www.linkedin.com/in/kian-kianpisheh-0646b283/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                className={styles.contactIcon}
                                src="./linkedin.svg"
                                alt="LinkedIn"
                            />
                        </a>

                        <a
                            href="/CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                className={styles.contactIcon}
                                src="/CV.svg"
                                alt="CV"
                            />
                        </a>

                        <a
                            href="https://scholar.google.ca/citations?user=H0dqYeEAAAAJ&hl=en"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                className={styles.contactIcon}
                                src="./scholar.svg"
                                alt="Google Scholar"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
