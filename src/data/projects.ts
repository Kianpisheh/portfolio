export type ProjectSection = {
    title: string;
    description: string;
    image_src: string;
};

export type Project = {
    id: number;
    title: string;
    description: string;
    paper_link?: string;
    summary: string;
    image_src: string;
    proj_sections: ProjectSection[];
};

export const projects: Project[] = [
    {
        id: 0,
        title: "SAHARA",
        description: "Self-supervised Audio-based Human Activity Recognition",
        paper_link: "https://dl.acm.org/doi/10.1145/3715071.3750540",
        image_src: "/SAHARA.svg",
        summary:
            "SAHARA is a self-supervised human activity recognition (HAR) system that models complex activities using everyday acoustic events, eliminating the need for dense labeled datasets. Instead of learning directly from labeled activity segments, the system discovers and clusters salient audio events, then maps these event patterns to activities through lightweight supervision. This design enables scalable personalization in real-world environments where activities are highly variable and labeled data is scarce, making it suitable for deployment in ubiquitous and edge-based intelligent systems.",
        proj_sections: [
            {
                title: "Audio Variability in Real-World Activities",
                image_src: "/SAHARA_1.svg",
                description:
                    "The same activity can produce very different audio depending on context and user behavior. For example, reheating food may include a mix of microwave hum, container movement, or background noise. This variability makes activity-level modeling brittle and motivates learning from reusable event-level representations instead.",
            },
            {
                title: "Representation Learning",
                image_src: "/SAHARA_2.svg",
                description:
                    "SAHARA learns audio event embeddings using a self-supervised Siamese framework, augmented with a custom regularization term to improve representation quality. In addition to standard similarity learning, we introduce a frequency-aware regularizer based on Earth Mover’s Distance (EMD) that pushes apart events with different spectral distributions. This prevents representation collapse across acoustically similar signals and produces a more discriminative embedding space, directly improving clustering and downstream activity recognition.",
            },
            {
                title: "Data Efficiency",
                image_src: "/SAHARA_3.svg",
                description:
                    "SAHARA excels in low-resource settings, significantly outperforming baselines as training data decreases from 80% to 10%. This advantage stems from its self-supervised learning framework combining contrastive objectives with frequency distribution regularization, enabling robust representation learning from minimal labels. By leveraging dynamic event segmentation and fuzzy rule-based modeling, SAHARA learns meaningful activity patterns from just a few examples—critical for personalized HAR systems where extensive labeled data is prohibitively expensive. The figure compares the SAHARA required labeled data aagainst the baseline across different activities",
            },
        ],
    },
    {
        id: 1,
        title: "exHAR",
        description:
            "An Interface for Helping Non-Experts Develop and Debug Knowledge-based Human Activity Recognition Systems",
        paper_link: "https://dl.acm.org/doi/10.1145/3643500",
        image_src: "/exHAR.svg",
        summary:
            "exHAR is an explainable human activity recognition (HAR) framework designed to empower end users to easily customize, understand, and debug their activity recognition systems. Unlike traditional black-box models, exHAR enables users to define activities through intuitive, rule-based representations grounded in common-sense knowledge. A key feature of exHAR is its interactive explanation interface: users can directly query the system about its predictions and receive clear, interpretable responses. These include explanations of why a prediction was made, why an expected prediction was not made, and how the system’s behavior can be adjusted. By supporting “why,” “why-not,” “what-if,” and “how-to” queries, exHAR turns HAR development into an interactive and transparent process, allowing users to iteratively refine their models and debug errors with confidence.",
        proj_sections: [
            {
                title: "Data Efficieny",
                image_src: "/exHAR_1.svg",
                description:
                    "In addition to its interpretability, exHAR is highly data-efficient compared to deep learning–based HAR approaches, even when the models are created directly by end users rather than trained automatically. It can achieve comparable or better performance using significantly fewer labeled samples, reducing the need for extensive data collection and retraining. This makes exHAR especially effective in real-world scenarios where labeled data is limited.",
            },
        ],
    },
    {
        id: 2,
        title: "FACE RECOGNITION ASSISTANT",
        description:
            "Face Recognition Assistant for People with Visual Impairments",
        paper_link: "https://dl.acm.org/doi/abs/10.1145/3351248",
        image_src: "./FaceRec.svg",
        summary:
            "FaceRec is a face recognition system designed to assist visually impaired individuals by helping them recognize people they interact with throughout their day. The system leverages one-shot learning to process face image embeddings for real-time identification. Additionally, it captures contextual information, such as time and location, to aid users in retrospectively labeling faces.",
        proj_sections: [],
    },
    {
        id: 3,
        title: "CONTENT-BASED VIDEO RETRIEVAL",
        description:
            "Content-based Video Retrieval in Traffic Videos using Latent Dirichlet Allocation Topic Model",
        paper_link: "https://arxiv.org/abs/2502.05457",
        image_src: "./VidRet.svg",
        summary:
            "A content-based video retrieval system that utilizes Topic Models, specifically Latent Dirichlet Allocation (LDA), to identify and cluster traffic patterns in an unsupervised manner. The system enables users to search for specific traffic patterns by specifying vehicle trajectories, making it easier to retrieve relevant video content. By applying LDA, the system effectively extracts underlying topics from the video data, allowing for more accurate and efficient traffic pattern retrieval.",
        proj_sections: [],
    },
];
