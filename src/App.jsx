import { useState } from 'react'
import './App.css'
import Posts from './components/Posts';
import PostById from './components/PostById';


function App() {

  const [isMounted, setIsMounted] = useState(false)

  const handleToggle = () => setIsMounted(!isMounted)

  return (
    <>
    <button onClick={handleToggle} >Toggle</button>
    {isMounted && <Posts/> }
    <PostById id={1} />
    </>
  )

}

export default App
