import { useState } from 'react';
import { ProjectDataList} from '../data/ProjectCardData'
import { ProjectList, SearchField } from '../components/projects/ProjectList';
import '../styles/project-list-page.css'

export const Projects = () => {
    const [inputText, setText ] = useState('');

    const filterByKeyword = (keyword: string) => {
        if (!keyword) return ProjectDataList;
        const lowerKeyword = keyword.toLowerCase();

        return ProjectDataList.filter(item => {
            return (
                item.title.toLowerCase().includes(lowerKeyword) ||
                item.languageAndTech.toLowerCase().includes(lowerKeyword) ||
                item.description.some(desc => desc.toLowerCase().includes(lowerKeyword)) ||
                item.features.some(feat => feat.toLowerCase().includes(lowerKeyword))
            );
        });
    };

    const filteredProjects = filterByKeyword(inputText);

    return(
        <div className='project-list-parent-container'>
            <div className='header-and-searchbar'>
                <h2>Projects</h2>
                <p> You can scroll through the list or use the search bar to narrow things down.</p>
                <SearchField inputText={inputText} setText={setText}/>
                {filteredProjects.length === 0 ? <p>No Results Found</p> : <></>}
            </div>
            <div className='project-list-container'>
                <ProjectList projectList={filteredProjects}/> 
            </div>
        </div>
    );
    
}