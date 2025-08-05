import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Movies from "./components/Movies";
import WatchList from "./components/WatchList";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";

function App() {
  let [watchlist, setWatchlist] = useState([])

  let handleAddToWatchlist = (movieObj) => {
    let newWatchlist = [...watchlist, movieObj]
    localStorage.setItem('moviesApp', JSON.stringify(newWatchlist))
    setWatchlist(newWatchlist)
    console.log(newWatchlist)
  }

  let handleRemoveFromWatchlist = (movieObj) => {
    let fileteredWatchlist = watchlist.filter((movie) =>{
      return movie.id != movieObj.id
     
    })
     setWatchlist(fileteredWatchlist)
      localStorage.setItem('moviesApp', JSON.stringify(fileteredWatchlist))
      console.log(fileteredWatchlist)
  }

  useEffect(()=>{
    let moviesFromLocalStorage = localStorage.getItem('moviesApp')
    if(!moviesFromLocalStorage){
      return 
    }
    setWatchlist(JSON.parse(moviesFromLocalStorage))

  },[])

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />
                <Movies handleAddToWatchlist={handleAddToWatchlist} handleRemoveFromWatchlist={handleRemoveFromWatchlist} watchlist={watchlist} />
              </>
            }
          />
          <Route path="/watchlist" element={<WatchList  watchlist={watchlist} setWatchlist={setWatchlist}  handleRemoveFromWatchlist={handleRemoveFromWatchlist}/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
