import '../../styles/about-page.css'
import slugify from 'slugify';


export const TOCBar = ({ tocList }: { tocList: Array<string> }) => {
  return (
    <div className="page-anchors">
      {tocList.map((value, index) => {
        const slug = slugify(value, { lower: true, strict: true });
        return (
          <span key={index}>
            <a href={`#${slug}`}>{value}</a>
            {index !== tocList.length - 1 ? ' | ' : null}
          </span>
        );
      })}
    </div>
  );
};