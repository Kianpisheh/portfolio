import { Analytics } from "@vercel/analytics/next";

import Navbar from "../components/Navbar";
import ProjectList from "../components/ProjectList";
import AboutCard from "../components/AboutCard";

import styles from "./page.module.css";

export const metadata = {
    title: "Kian Kianpisheh | Portfolio",
};

export default function Home() {
    const currentYear = new Date().getFullYear();

    return (
        <div className={styles.container}>
            <Navbar />
            <AboutCard />
            <ProjectList />

            {/* FOOTER */}
            <div className={styles.footer}>
                <div>{currentYear}. Kian Kianpisheh.</div>
            </div>
            <Analytics />
        </div>
    );
}
