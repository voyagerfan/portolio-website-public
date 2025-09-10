import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../../styles/home-page-components.css'

export type CarouselData = {
    imgPath: string,
    title: string,
    desc: string,
    slug: string
}

export const FeaturedProjectsCarousel = ({ carouselArray }: { carouselArray: Array<CarouselData> }) => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [currentCarouselIndex, setCarouselIndex] = useState(0)

    useEffect(() => {
        if (!isPlaying) return;
        const indexIncrementer = setInterval(() => {
            setCarouselIndex(prevIndex => (prevIndex < carouselArray.length-1) ? prevIndex + 1 : 0);
        }, 3500);
        return () => clearInterval(indexIncrementer)
    }, [isPlaying, carouselArray.length]);
    return (
        <div className='carousel-container'>
            <ViewPort
            key={carouselArray[currentCarouselIndex].slug} 
            imgPath={carouselArray[currentCarouselIndex].imgPath} 
            title={carouselArray[currentCarouselIndex].title} 
            desc={carouselArray[currentCarouselIndex].desc}
            slug={carouselArray[currentCarouselIndex].slug}/>

            <PaginationIndicatorContainer totalIndicators={carouselArray.length} currentIndex={currentCarouselIndex}/>

            <div className='view-port-button-container'>
                <span title='Back' onClick={() => setCarouselIndex(prevIndex => (prevIndex <= 0) ? carouselArray.length-1 : prevIndex -1) }>&#x23EA;</span>
                <span title='Play/Pause' onClick={() => setIsPlaying(prev => !prev)}>{isPlaying ? '⏸️' : '▶️'}</span>
                <span title='Forward' onClick={() => setCarouselIndex(prevIndex => (prevIndex < carouselArray.length-1) ? prevIndex + 1 : 0)}>&#x23E9;</span>
            </div>
        </div>
    );
};

export const ViewPort = ({imgPath, title, desc, slug}: CarouselData) => {
    return (
        <Link to={`/projectdetailpage/${slug}`} className='viewport-container fade'>
            <div className='viewport-caption-text'>
                <h2>{title}</h2>
                <h4>{desc}</h4>
            </div>
            <img src={imgPath} />
        </Link>
    );
};

export const PaginationIndicatorContainer = ({totalIndicators, currentIndex}: {totalIndicators: number, currentIndex: number}) => {
    return(
        <div className='indicator-container'>
            {Array.from({length: totalIndicators}).map((_, index) => (
                <PaginationIndicator indicatorIndex={index} currentIndex={currentIndex}/>
            ))}
        </div>
    );
};

export const PaginationIndicator = ({indicatorIndex, currentIndex}: {indicatorIndex: number, currentIndex: number}) => {
    return(
        <span tabIndex={indicatorIndex} className={indicatorIndex === currentIndex ? 'single-indicator is-active' : 'single-indicator'} ></span>
    );
};

