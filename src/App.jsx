import React from 'react'
import Card from './components/Card'
import User from './User'

const App = () => {

const jobs = [
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part-Time",
    tag2: "Senior Level",
    pay: 120,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    company: "Google",
    datePosted: "2 weeks ago",
    post: "Frontend Developer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: 95,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    company: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: 110,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    company: "Apple",
    datePosted: "1 week ago",
    post: "Product Designer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: 105,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    company: "Microsoft",
    datePosted: "10 days ago",
    post: "Software Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: 130,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    company: "Netflix",
    datePosted: "4 days ago",
    post: "UI Designer",
    tag1: "Part-Time",
    tag2: "Mid Level",
    pay: 115,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    company: "Adobe",
    datePosted: "6 days ago",
    post: "Backend Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: 100,
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    company: "NVIDIA",
    datePosted: "2 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: 140,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/salesforce.com",
    company: "Salesforce",
    datePosted: "8 days ago",
    post: "UX Researcher",
    tag1: "Part-Time",
    tag2: "Junior Level",
    pay: 85,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/uber.com",
    company: "Uber",
    datePosted: "12 days ago",
    post: "Full Stack Developer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: 125,
    location: "Mumbai, India"
  }
];

const arr=[10,20,30]


  return (
    
    <div className='parent'>
     {arr.map(function(elem){
      return <User name={elem}/>
     })}
    </div>
  )
}

export default App