import { useState } from 'react'
import './App.css'
import NavBar from './Components/Nav/NavBar'
import UpperSec from './Components/Main/UpperSec'
import BlogSection from './Components/Main/BlogSection';

const App = () => {
  const businessBlogs = [
    {
      image: "https://source.unsplash.com/400x250/?business",
      title: "How Startups Scale in 2025",
      desc: "Key strategies businesses are using to grow faster."
    },
    {
      image: "https://source.unsplash.com/400x250/?finance",
      title: "Future of Digital Marketing",
      desc: "Trends that will shape online businesses."
    },
    {
      image: "https://source.unsplash.com/400x250/?corporate",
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
