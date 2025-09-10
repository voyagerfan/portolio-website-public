import '../../styles/at-a-glance.css'

export const Glance = () => {
    return(
        <div className='glasses-container'>
            <div className="glasses-wrapper">
                <div className="glasses-frame">
                    <div className="lens left-lens">
                        <div className="lens-content">
                            <div>skill 1 </div>
                            <div>skill 2 </div>
                            <div>skill 3 </div>
                            <div>skill 4  </div>
                            <div>skill 5 </div>
                        </div>
                    </div>

                    <div className="bridge"></div>

                    <div className="lens right-lens">
                        <div className="lens-content">
                            <div>skill 1 </div>
                            <div>skill 2 </div>
                            <div>skill 3 </div>
                            <div>skill 4  </div>
                            <div>skill 5 </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
        
    );
};