import './App.css';
import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import {
  HashRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import LoadingBar from 'react-top-loading-bar'

const App=()=>{
  const pagesize=10;
  const apikey=process.env.REACT_APP_NEWS_API
  const [progress, setProgress] = useState(0)
  
  
    return (
  <div> 
    <Router> 
        <Navbar/>
        <LoadingBar
        height={3}
        color='red'
        progress={progress}
        onLoaderFinished={() => setProgress(0)}

      />
        <Routes>
     <Route exact path="/general" element={<News setProgress={setProgress} apikey={apikey} key="general" pagesize={pagesize} country='us' category="general" />} />
     <Route exact path="/business"element={ <News setProgress={setProgress} apikey={apikey} key="business" pagesize={pagesize} country='us' category="business"/>}/>
     <Route exact path="/entertainment" element={<News setProgress={setProgress} apikey={apikey} key="entertainment" pagesize={pagesize} country='us' category="entertainment"/>}/>
     <Route exact path="/general" element={<News setProgress={setProgress} apikey={apikey} key="general" pagesize={pagesize} country='us' category="general" />} />
     <Route exact path="/healthscience" element={<News setProgress={setProgress} apikey={apikey} key="healthscience" pagesize={pagesize} country='us' category="healthscience"/>}/>
     <Route exact path="/sports" element={<News setProgress={setProgress} apikey={apikey} key="sports" pagesize={pagesize} country='us' category="sports"/>}/>
     <Route exact path="/technology" element={<News setProgress={setProgress} apikey={apikey} key="technology" pagesize={pagesize} country='us' category="technology"/>}/>
      </Routes>
     </Router>
      </div> 
    )
  }

  export default App;