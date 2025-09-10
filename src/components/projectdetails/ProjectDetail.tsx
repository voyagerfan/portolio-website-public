import React, { useState } from "react";
import { ProjectDetailData } from "../../data/ProjectDetailData";
import { TOCBar } from "../shared/TOCbar";
import slugify from "slugify";
import '../../styles/project-detail-component.css'
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

enum TOC {
    OverView = "Overview",
    Features = "Features",
    ScreenShots = "Screen Shots",
    VideoDemo = "Video Demo",
    Challenges = "Challenges",
    LessonsLearned = "Lessons Learned",
    FuturePlans = "Future Plans"
}

type SectionContainerProps = {
    children: React.ReactNode
    headerId: string
}

type SectionProps = ProjectDetailData & {
    headerId: string
}

export const SectionContainer = ({
    children, 
    headerId, 
    className = ""
} : SectionContainerProps & { className: string }) => {
    const slugifiedID = slugify(headerId, { lower: true, strict: true });
    return(
        <section className="section-container">
            <h2 id={slugifiedID}>{headerId}</h2>
            <div className={`section-container-div ${className}`}>
                {children}
            </div>
            
        </section>
    );
};

export const TableOfContents = () => {
    const tocStrings = PropToTOC.map(({label}) => label);
    return(
        <TOCBar tocList={tocStrings}/>
    );
};

export const OverviewSection = (props: SectionProps) => {
    return(
        <SectionContainer headerId={props.headerId} className="overview-section">
            {props.overview.map((value, index) =>
                <p key={index}>{value}</p>
            )}
        </SectionContainer>
    );

};

export const FeatureSection = (props: SectionProps) => {
    return (
        <SectionContainer headerId={props.headerId} className="feature-section">
            <p>{props.features?.intro}</p>
            <div>
                <ul className='featureList'>
                {props.features?.bullets.map((feature, index) => (
                    <li className='listItem'key={index}>{feature}</li>
                ))}
                </ul>
            </div>
        </SectionContainer>
  );
};

export const ScreenShotSection = (props: SectionProps) => {
    const [selectedImage, setImage] = useState([{src: ""}])
    const [open, setOpen] = useState(false);

    return(
        <SectionContainer headerId={props.headerId} className="screenshot-section">
            {props.screenshots?.map((value, index) => (
                <figure className="image-caption-pair">
                    <img
                        key={index} 
                        src={value.src}
                        alt={value.caption}
                        onClick={() => {
                            setImage([{src: value.src}])
                            setOpen(true)
                        }}
                    />
                    <figcaption>{value.caption}</figcaption>
                </figure>
            ))}

            <Lightbox
                open={open}
                close={() => setOpen(false)}
                slides={selectedImage}
                controller={{
                    closeOnBackdropClick: true,
                    disableSwipeNavigation: true
                }}
                render={{
                    iconPrev: () => null,
                    iconNext: () => null
                }}                
            /> 
        </SectionContainer>
    );
};

export const VideoDemoSection = (props: SectionProps) => {
    return(
        <SectionContainer headerId={props.headerId} className="video-demo-section">
            <iframe
                style={{ marginTop: '20px' }}
                width="560"
                height="315" 
                src={props.videoDemo?.src}
                title ="Video demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />
            <table>
                {props.videoDemo?.timestamp.map((value) => (
                    <tr className='timeStampRow'>
                        <td>{value.time}</td>
                        <td>{value.caption}</td>
                    </tr>
                ))}
            </table>  
        </SectionContainer>
    );
};

export const ChallengesSection = (props: SectionProps) => {
    return (
        <SectionContainer headerId={props.headerId} className="challenges-section">
            {props.challenges?.map((value, index) =>
                <p key={index}>{value}</p>
            )}
        </SectionContainer>
    );
};

export const LessonsLearnedSection = (props: SectionProps) => {
    return (
       <SectionContainer headerId={props.headerId} className="lessons-section">
            {props.lessonsLearned?.map((value, index) =>
                <p key={index}>{value}</p>
            )}
        </SectionContainer>
    );
};

export const FuturePlansSection = (props: SectionProps) => {
    return (
        <SectionContainer headerId={props.headerId} className="lessons-section">
            <p>
                {props.futurePlans}
            </p>
        </SectionContainer>
    );
};

export const PropToTOC = [
    {key: "overview", label: TOC.OverView, Component: OverviewSection},
    {key: "features", label: TOC.Features, Component: FeatureSection},
    {key: "screenshots", label: TOC.ScreenShots, Component: ScreenShotSection},
    {key: "videoDemo", label: TOC.VideoDemo, Component: VideoDemoSection},
    {key: "challenges", label: TOC.Challenges, Component: ChallengesSection},
    {key: "lessonsLearned", label: TOC.LessonsLearned, Component: LessonsLearnedSection},
    {key: "futurePlans", label: TOC.FuturePlans, Component: FuturePlansSection}
] as const;
