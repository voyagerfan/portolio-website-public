import '../styles/about-page.css'
import { RadarChartComponent } from '../components/about/RadarChartComponent'
import { TOCBar } from '../components/shared/TOCbar'
import slugify from 'slugify'

const tocStringList = [
   "Lorem",
   "Ipsem",
   "dolor",
   "si",
   "amet"
]
export const About = () => (
    <div className="parent-container">
        <h1 className='page-title'>Lorem Ipsem</h1>
        <TOCBar tocList={tocStringList}/>
        <section>
            <h2 id={slugify(tocStringList[0])}><u>{tocStringList[0]}</u></h2>
            <div className='inner-section-content'>
                
            </div> 
        </section>

        <section>
            <h2 id={slugify(tocStringList[1],{ lower: true, strict: true })}> <u>{tocStringList[1]}</u> </h2>
            <div className='inner-section'>
                <h3> lorem </h3>
                    <div className='inner-section-content skills-and-technology'>
                        <div className='language-div'>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                            <ul>
                                <li>lorem</li>
                                <li>ipsem</li>
                                <li>dolor</li>
                                <li>sit</li>
                            </ul>
                            <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                            <ul>
                                <li>lorem</li>
                                <li>ipsem</li>
                            </ul>
                        </div>
                        <div className='radar-div'>
                            <RadarChartComponent/>
                        </div>
                    </div>
                <h3>Frameworks</h3>
                <div className='inner-section-content frameworks'>
                    <div className='framework-text'>
                        <h4>Mobile</h4>
                            <ul>
                                <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</li>
                                <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed. </li>
                            </ul>
                        <h4>lorem ispem</h4>
                            <ul>
                                <li>lorem</li>
                                <li>ipsem</li>
                                <li>dolor</li>
                                <li>sit</li>
                            </ul>
                    </div>
                    <div className='framework-icon-div'>
                        <img src="./images/someImage.webp" alt="icon"></img>
                    </div>
                    
                </div>
                <h3> Lorem </h3>
                    <div className='inner-section-content tools'>
                        <div className='tool-text'>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                            <ul>
                                <li><h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</h3>
                    <div className='inner-section-content'>
                        <div className='inner-section-content-split'>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>

                        </div>
                    </div></li>
                                    <ul>
                                        <li>lorem</li>
                                        <li>ipsem</li>
                                        <li>dolor</li>
                                        <li>sit</li>
                                    </ul>
                                <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</li>
                                    <ul>
                                        <li>Lorem, Ipsem</li>
                                    </ul>
                                <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</li>
                                    <ul>
                                        <li>lorem</li>
                                        <li>ipsem</li>
                                        <li>dolor</li>
                                        <li>sit</li>
                                    </ul>
                                <li>lorem / ipsem</li>
                                    <ul>
                                        <li>lorem</li>
                                        <li>ipsem</li>
                                        <li>dolor</li>
                                        <li>sit</li>
                                    </ul>
                                <li>lorem</li>
                                    <ul>
                                        <li>lorem</li>
                                        <li>ipsem</li>
                                        <li>dolor</li>
                                        <li>sit</li>
                                    </ul>
                            </ul>
                        </div>
                        <img src="./images/someImage.webp"></img>
                    </div>
            </div> 
        </section>

        <section>
            <h2 id={slugify(tocStringList[2],{ lower: true, strict: true })}> <u>{tocStringList[2]}</u> </h2>
            <div className='inner-section'>
                <h3> Lorem </h3>
                <div className='inner-section-content'>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                </div>
                    
                <h3> lorem </h3>
                    <div className='inner-section-content'>
                        <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.
                        </p>
                    </div>
                    
            </div> 
        </section>

        <section>
            <h2 id={slugify(tocStringList[3],{ lower: true, strict: true })}> <u>{tocStringList[3]}</u> </h2>
            <div className='inner-section'>
                <h3> Lorem Ipsem </h3>
                    <div className='inner-section-content'>
                        <p> 
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.
                        </p>
                    </div>    
                <h3> lorem ipsem</h3>
                    <div className='inner-section-content'>
                        <p> 
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.
                        </p>
                    </div>
            </div> 
        </section>

        <section>
            <h2 id={slugify(tocStringList[4],{ lower: true, strict: true })}> <u>{tocStringList[4]}</u> </h2>      
            <div className='inner-section'>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
                <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</h3>
                    <div className='inner-section-content'>
                        <div className='inner-section-content-split'>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>

                        </div>
                    </div>
                <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</h3>
                    <div className='inner-section-content'>
                        <div className='inner-section-content-split'>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>

                        </div>
                    </div>
            </div> 
        </section>
    </div> 
)
