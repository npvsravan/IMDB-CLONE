import React, { useEffect, useState } from 'react'
import genreids from '../Utility/genre'

function WatchList({watchlist , setWatchlist, handleRemoveFromWatchlist}) {

  const[search, setSearch] = useState('')
  const[genrelist, setgenrelist] = useState(['All Genres'])
  const[currgenre, setcurrgenre]=useState('All Genres')

  let handleSearch = (e) =>{
    setSearch(e.target.value)

  }

  let handlefilter =(genre)=>{
    setcurrgenre(genre)
  }

  let sortIncreasing =() =>{
    let sortedMovies=watchlist.sort((movieA, movieB)=>{
      return movieA.vote_average - movieB.vote_average
    })
    setWatchlist([...sortedMovies])
  }

  let sortDecreasing =() =>{
    let sortedMovies=watchlist.sort((movieA, movieB)=>{
      return movieB.vote_average - movieA.vote_average
    })
    setWatchlist([...sortedMovies])
  }

  // let deleteWatchlist =(movieObj)=>{
  //   let deletedwatchlist=watchlist.filter((movie)=>{
  //     return movie.id !=movieObj.id
  //   })
  //   setWatchlist(deletedwatchlist)
  // }

  useEffect(()=>{
    let temp=watchlist.map((movieObj)=>{
      return genreids[movieObj.genre_ids[0]]
    })
    temp=new Set(temp)
    setgenrelist(['All Genres', ...temp])
    console.log(temp)
  } ,[watchlist])




  return (
    <>

    <div className='flex justify-center flex-wrap m-5 '>
      {genrelist.map((genre)=>{
        return <div onClick={()=>handlefilter(genre)} className={currgenre==genre?'flex justify-center items-center bg-blue-400 rounded-xl h-[3rem] w-[9rem] text-white font-bold my -3 mx-4':'flex justify-center items-center bg-gray-400 rounded-xl h-[3rem] w-[9rem] text-white font-bold mx-4'}>{genre}</div>
      })}
    
       

  </div>



    <div className='flex justify-center my-5'>
      <input onChange={handleSearch} value={search} type="text" className='h-[3rem] w-[18rem] bg-gray-200 outline-none px-4 ' placeholder='Search Movies'/>
    </div>

    <div className='overflow-hidden rounded-lg border border-gray-200 m-8'>

      <table className='w-full text-center text-gray-500'>

        <thead className='border-b-2'>
          <tr>
            <th className='w-[50%]'>Name</th>
            <th className='flex justify-center'>
              <div onClick={sortIncreasing}className='p-2 cursor-pointer'> <i class="fa-solid fa-arrow-up"></i></div>
               <div className='p-2'>Ratings</div>
               <div onClick={sortDecreasing} className='p-2 cursor-pointer'><i class="fa-solid fa-arrow-down"></i></div>
            </th>
           
            <th>Popularity</th>
            <th>Genre</th>
          </tr>
        </thead>

        <tbody >
          {watchlist.filter((movieObj)=>{
            if(currgenre=='All Genres'){
              return true
            }else{
              return genreids[movieObj.genre_ids[0]]==currgenre
            }
          }).filter((movieObj)=>{
            return movieObj.title.toLowerCase().includes(search.toLocaleLowerCase())
          }).map((movieObj) =>{
            return  <tr className='border-b-2'>
            <td className='flex items-center px-6 py-4'>
              <img className='h-[6rem] w-[10rem]' src={`https://image.tmdb.org/t/p/original/${movieObj.poster_path}`} alt="Movie Poster" />
              <div className='mx-10'>{movieObj.title} </div>
            </td>

            <td>{movieObj.vote_average}</td>
            <td>{movieObj.popularity}</td>
            <td>{genreids[movieObj.genre_ids[0]]}</td>


            <td onClick={() => handleRemoveFromWatchlist(movieObj)} className='text-red-800 cursor-pointer  my-3 h-[6rem]  bg-red-900/60 rounded-xl'>Delete</td>
          </tr>
          })}

         
        </tbody>

      </table>
    </div>
        </>
  )
}

export default WatchList