"use client";
function SearchBar() {
  return (
    <div className='max-w-3xl p-4 mx-auto bg-white rounded-lg shadow-md'>
      <input type='text' placeholder='what are you craving today?' className='w-full text-sm outline-none' />
    </div>
  );
}

export default SearchBar;
