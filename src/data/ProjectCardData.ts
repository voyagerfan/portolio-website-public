export type ListItem = {
    id: number,
    title: string,
    languageAndTech: string,
    description: Array<string>,
    features: Array<string>,
    image: string,
    slug: string 
}

export const ProjectDataList: Array<ListItem> = [
    {
        id: 1,
        title: "Title of the project",
        languageAndTech: "Langauge and tech used",
        description: [
            "description List.",
        ],
        features: [
            "add features here"
        ],
        image: "/images/your-image.webp",
        slug: "my-slug" 
    } // add more cards as needed
];