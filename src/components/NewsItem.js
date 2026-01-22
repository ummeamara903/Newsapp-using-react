
import React  from 'react'

const NewsItem =(props)=> {
    

   let {title,description ,imageurl,newsurl,author,date,source}=props
    return (
      <div className="my-3">
        <div className="card" >
       <div style={{display:'flex', right:'0', justifyContent:'flex-end',position:'absolute' }}> 
        <span className="badge rounded-pill bg-success" >  {source} </span></div>
      <img src={imageurl?imageurl:"https://fps.cdnpk.net/images/home/subhome-ai.webp?w=649&h=649"} className="card-img-top" alt="..."/>
      <div className="card-body">
        <h5 className="card-title">{title}....</h5>
        <p className="card-text">{description}....</p>
        <p className="card-text">By {!author?"Unknown" :author} on {new Date(date).toGMTString()}</p>
        <a href={newsurl} target="_blank" className="btn btn-sm  btn-primary">Read more</a>
      </div>
      </div>
    </div>
    )
  }

export default NewsItem