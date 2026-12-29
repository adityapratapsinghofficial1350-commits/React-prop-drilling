import React from 'react'

const Card = () => {
  return (
    <div className='card'>
        <div className="top">
            <img src='https://images.pexels.com/photos/28683176/pexels-photo-28683176.jpeg?cs=srgb&dl=pexels-mahmoud-yahyaoui-28683176.jpg&fm=jpg' alt='dogpic'></img>
            <button type='button'>Save</button>
        </div>
        <div className="middle">
            <h2>Amazon</h2>
            <h3>Senior UI/UX Designer</h3>
            <button type='button'>Part-Time</button>
            <button type='button'>Senior Level</button>
        </div>
        <div className="bottom">
            <button type='button'>Apply now</button>
        </div>
    </div>
  )
}

export default Card