import React from 'react'

const WomenCollection = (props) => {
    const{title,image1, image2, image3, image4} = props.ladiesFashion;

  return (
    <div className='collectionSection'>
      <h2>{title}</h2>
      
      <div className="bannerBox">
         <img src={"assets/girls.jfif"} alt="" />
      </div>

      

     <div className='womenImage'>
      <img src={image1} alt="Image 1" />
      <img src={image2} alt="Image 2" />
      <img src={image3} alt="Image 3" />
      <img src={image4} alt="Image 4" />
    </div>
    </div>
  )
}

export default WomenCollection