import { useParams } from 'react-router-dom';
import { ProjectDetailMap, ProjectLinks } from '../data/ProjectDetailData'
import { TableOfContents, PropToTOC } from '../components/projectdetails/ProjectDetail'
import '../styles/project-detail-page.css'

const DisplayLinks = ({ linkArray }: { linkArray: ProjectLinks[] })  => {
    if(linkArray.length === 0) return null;

    return(
        <p>
            Links:{" "}
            {linkArray.map((value, index) =>
                <span key={index}>
                    <a href={value.src} target="_blank" rel="noopener noreferrer">
                        {value.linkText}
                    </a>
                    {index !== linkArray.length-1 && " | "}
                </span>
            )}
        </p>

    );
};

export const ProjectDetails = () => {
    const { slug } = useParams<{ slug: string }>();
    //const slug = "my-slug"
    console.log(slug)
    const pageData = ProjectDetailMap.get(slug!)
    if(!pageData) {
        return (<div>Project not found</div>);   
    }
   
    return (
        <div className='parent-container'>
            <div className='header'>
                <h1> {pageData.title} </h1>
                <DisplayLinks linkArray={pageData.links} />
            </div>
            <TableOfContents/>
            {PropToTOC.map(({key, label, Component}) => 
                    pageData[key] ? (
                        <div key={key}>
                            <Component {...pageData} headerId={label}/>
                        </div>
                    ) : null
                )
            }
        </div>
    );
};