import { ListItem } from '../../data/ProjectCardData'
import { Link } from 'react-router-dom';
import '../../styles/project-card.css'

type SearchState = {
  inputText: string,
  setText: React.Dispatch<React.SetStateAction<string>>
}

export const ProjectList = ({projectList}: {projectList: Array<ListItem>}) => {
    return (
        <div>
            <List items={projectList} />
        </div>
    );    
};

const ProjectCard = ({ id, title, languageAndTech, description, features, image, slug }: ListItem) => {
  return (
    <Link to={`/projectdetailpage/${slug}`} className='card-link'>
      <div className="card" key={id}>
        <div className="card-text">
          <h2>{title}</h2>
          
          <span className="boldKey">lorem ipsem</span> {languageAndTech}
      
          {description.map((desc, index) => (
            <>
              <p key={index}>{desc}</p>
            </>
          ))}
          <div>
            <span className="boldKey">lorem ipsem</span>
            <ul className='featureList'>
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
        <img src={image} alt={title} />
      </div>
    </Link>
  );
};

const List = ({ items }: { items: Array<ListItem> }) => {
  return (
    <>
      {items.map((item) => (
        <ProjectCard id={item.id} title={item.title} languageAndTech={item.languageAndTech} description={item.description} features={item.features} image={item.image} slug={item.slug}/>
      ))}
    </>
  );
};

export const SearchField = ({ inputText, setText }: SearchState ) => {

    return (    
        <input
          className='input-field'
          type="text"
          value={inputText}
          onChange={(e) => {setText(e.target.value)}}
          placeholder='Search By Keyword'
        />
    );
};
