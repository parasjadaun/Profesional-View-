import React from 'react'
import Section1 from './components/section1/Section1'

const App = () => {
   const users = [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Already using digital banking tools and happy with their experience. They value convenience, speed, and seamless integration across devices.',
      color: 'royalblue',
      tag: 'Satisfied Customer'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color: 'lightseagreen',
      intro: 'Has access to basic banking but lacks tailored financial products. Needs better credit options, savings tools, and personalized guidance.',
      tag: 'Underserved Segment'
    },
    {
      img: 'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color: 'orange',
      intro: 'Relies on cash, prepaid cards, or alternative financial services. Open to digital banking if it feels accessible, affordable, and trustworthy.',
      tag: 'Underbanked Prospect'
    },
    {
      img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color: 'pink',
      intro: 'A younger, digitally-native audience exploring financial independence for the first time. Driven by lifestyle choices and peer influence.',
      tag: 'Emerging Explorer'
    },
    {
      img: 'https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Represents the broad middle market — functional banking users who engage occasionally and respond well to relevant nudges and offers.',
      color: 'black',
      tag: 'Mainstream User'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App
