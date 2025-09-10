import { FeaturedProjectsCarousel } from '../components/homepage/FeaturedCarousel'
import { Glance } from '../components/homepage/AtAGlance'
import { FeaturedData } from '../data/FeaturedProjectsData'
import '../styles/home-page.css'

export const Home = () => (
    <div className='home-page-parent-container'>
        <p className="tagline">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.
        </p>
        <h1 className="glasses-title">Lorem Ipsem</h1>
        <Glance />
        <h1>Lorem Ipsem</h1>
        <FeaturedProjectsCarousel carouselArray={FeaturedData} />

    </div>
)