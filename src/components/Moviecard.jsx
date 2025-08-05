function Moviecard({
  movieObj,
  poster_path,
  name,
  handleAddToWatchlist,
  handleRemoveFromWatchlist,
  watchlist,
}) {
  function doesContain(movieObj) {
    for (let i = 0; i < watchlist.length; i++) {
      if (watchlist[i].id == movieObj.id) {
        return true
      }
    }
    return false
  }
  return (
    <div
      className="relative h-[40vh] w-[160px] p-3 bg-cover bg-center flex flex-col items-end rounded-xl hover:scale-110 duration-300 cursor-pointer"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})`,
      }}
    >
      {doesContain(movieObj) ? (
        <div
          onClick={() => handleRemoveFromWatchlist(movieObj)}
          className="flex justify-center items-center h-8 w-8 rounded-lg bg-gray-900/60"
        >
          &#10060;
        </div>
      ) : (
        <div
          onClick={() => handleAddToWatchlist(movieObj)}
          className="flex justify-center items-center h-8 w-8 rounded-lg bg-gray-900/60"
        >
          &#128525;
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 text-white text-xl w-full p-2 text-center bg-gray-900/60">
        {name}
      </div>
    </div>
  );
}

export default Moviecard;
