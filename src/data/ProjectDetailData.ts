export type Pair<K,V> = {
    first: K;
    second: V;
};

export type Features = {
    intro: string,
    bullets: Array<string>
}

export type ScreenShots = {
    src: string,
    caption: string
}

export type VideoDemo = {
    src: string,
    timestamp: Array<TimeStamp>
}

export type ProjectLinks = {
    src: string,
    linkText: string
}

export type TimeStamp = {
    time: string,
    caption: string
}

export type ProjectDetailData = {
    title: string,
    overview: Array<string>,
    links: Array<ProjectLinks>,
    features?: Features,      
    screenshots?: Array<ScreenShots>,
    videoDemo?: VideoDemo,
    challenges?: Array<string>,
    lessonsLearned?: Array<String>,
    futurePlans?: string
};

export const ProjectDetailMap = new Map<string, ProjectDetailData>([
    ["my-slug", 
        {
            title: "Title",
            overview: [
                "Add your overview here",
                "Any additional info"
            ],
            links: [
                {src: "link to the site", linkText: "desired link text"}
            ],
            // features is an optional field.
            features: {
                intro: "Topic sentence",
                bullets: [
                    "add bullet points here"
                    //add more bullet points
                ]
            },
            // screenshots is an optional field
            screenshots: [
                {src: "/images/your-image.webp", caption: "your-caption"},
            ],
            // videoDemo is an option field
            videoDemo: {
                src: "link you your video", 
                timestamp: [
                    {time: "00:08", caption: "Start of App"},
                ],
            },
            // challenges is an optional field
            challenges: [
                "Add your challenges here"
                // add more challenges if needed
            ],
            // lessonsLearned is an optional field
            lessonsLearned: [
                "I learned....",
                // add more lessons as needed
            ],
            // futurePLans is an optional field
            futurePlans: "I plan to..."
        }
    ]
    // add more key value pairs
]);

