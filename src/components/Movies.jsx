import React, { StrictMode, useEffect, useState } from "react";
import Moviecard from "./Moviecard";
import axios from "axios";  
import Pagination from "./Pagination";

function Movies({ handleAddToWatchlist, handleRemoveFromWatchlist , watchlist}) {

  const [movies, setMovies]=useState([]);
  const [pageNo, setpages]=useState(1);

  const nextpage =() =>{
  
    setpages(pageNo+1);
  }

  const prevpage=()=>{
      if(pageNo==1){
      setpages(pageNo)
    }else{
  setpages(pageNo-1)
    }
  
  }


  useEffect(()=>{
    axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=df890caf93d56da177460f63160e0b3a&language=en-US&page=${pageNo}`).then(function( res){

     setMovies(res.data.results)
    })
  }, [pageNo])

  return (
    <div className="p-5">
      <div className="text-2xl m-5 text-center font-bold">Trending Movies</div>
      <div className="flex flex-row flex-wrap justify-around gap-8">
       
        {movies.map((movieObj)=>{
          return <Moviecard key={movieObj.id} movieObj={movieObj} poster_path={movieObj.poster_path} name={movieObj.original_title} handleAddToWatchlist={handleAddToWatchlist} handleRemoveFromWatchlist={handleRemoveFromWatchlist} watchlist={watchlist}/>
        })}
      </div>
      
      <Pagination nextpage={nextpage} prevpage={prevpage} pageNo={pageNo}/>
    </div>
  );
}

export default Movies;  

// https://api.themoviedb.org/3/movie/popular?api_key=df890caf93d56da177460f63160e0b3a&language=en-US&page=1