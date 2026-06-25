import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 rounded-4xl p-6 flex  flex-nowrap gap-10 overflow-auto'>
     { props.users.map(function(elm,idx){
      return <Rightcard color={elm.color}intro={elm.intro} id={idx}img={elm.img} tag={elm.tag}/>}
       
     )}
     </div>
   )
}

export default Rightcontent
