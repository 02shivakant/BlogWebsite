import { useState } from 'react'
import './App.css'
import NavBar from './Components/Nav/NavBar'
import UpperSec from './Components/Main/UpperSec'
import BlogSection from './Components/Main/BlogSection';


const App = () => {
  const businessBlogs = [
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZhtzMKXheQSG-PZbb-HKJHBrgLQSrA35kHA&s",
      title: "How Startups Scale in 2025",
      desc: "Key strategies businesses are using to grow faster."
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh3Eg-xS3utqOYhGuuDO7zBD50muNBf3HKoQ&s",
      title: "Future of Digital Marketing",
      desc: "Trends that will shape online businesses."
    },
    {
      image: "https://thumbs.dreamstime.com/b/friends-blogger-make-video-startup-new-business-international-blog-internet-videoblog-communication-modern-technology-92085144.jpg",
      title: "Leadership in Modern Companies",
      desc: "How leaders are adapting to remote work culture."
    }
  ];


  return (
    <>
    <NavBar/>
     <UpperSec/>
    <BlogSection title="Business" blogs={businessBlogs} />
      <BlogSection title="Technology" blogs={businessBlogs} />
      <BlogSection title="Startups" blogs={businessBlogs} />
     

    </>
  )
};

export default App
