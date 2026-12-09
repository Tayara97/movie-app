const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="max-w-3xl w-full px-4 py-3 mx-auto rounded-lg bg-light-100/5 mt-10 ">
      <div className="flex items-center relative">
        <img
          className="size-5 absolute left-2"
          src="/search.svg"
          alt="search icon"
        />
        <input
          type="text"
          className="w-full h-full py-2 placeholder-light-200 pl-10 bg-transparent text-base text-gray-200 outline-hidden"
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};
export default Search;
