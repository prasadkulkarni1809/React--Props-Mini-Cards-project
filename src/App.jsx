import React from 'react'
import Card from './components/card';

const App = () => {

  const jobOpenings = [
    {
      
      brandLogo:"https://yt3.googleusercontent.com/bAseQlKvNmjdLQrvYWm_q3QDp8C8YKyYI-nYJewgOkPi0JU1_3X9oFgjrEdzkOlXzLGFxFbnsw=s900-c-k-c0x00ffffff-no-rj",
      company: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://m.media-amazon.com/images/I/31epF-8N9LL.png",
      company: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/facebook.com",
      company: "Meta",
      datePosted: "10 days ago",
      post: "React Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      company: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      company: "Netflix",
      datePosted: "1 week ago",
      post: "UI Engineer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$65/hr",
      location: "Delhi, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      company: "Microsoft",
      datePosted: "6 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hr",
      location: "Chennai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/adobe.com",
      company: "Adobe",
      datePosted: "4 weeks ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/uber.com",
      company: "Uber",
      datePosted: "8 days ago",
      post: "Software Engineer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$75/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/airbnb.com",
      company: "Airbnb",
      datePosted: "2 days ago",
      post: "React Native Developer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$68/hr",
      location: "Goa, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      company: "Tesla",
      datePosted: "9 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$58/hr",
      location: "Bangalore, India"
    }
  ];

  return (
    <div className='parent'>
      {jobOpenings.map(function(elem){
        return <Card company={elem.company} brandLogo={elem.brandLogo} tag1={elem.tag1} tag2 = {elem.tag2} brandLogo ={elem.brandLogo} pay={elem.pay} datePosted={elem.datePosted}  location={elem.location} post={elem.post} />
      })}
    </div>
  )
}

export default App