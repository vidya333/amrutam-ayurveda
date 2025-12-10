import React from 'react';
import './SearchBox.css';
import searchIcon from '../assets/search.png';
import bagIcon from '../assets/Frame.png';

function SearchBox() {
  return (
    <div className='search-section'>
      <h2 className='store-title text-center'>Store</h2>

      <div className="search-box">
        {/* Search Container */}
        <div className="search-container">
          <img src={searchIcon} alt="search" className="search-icon" />
          <input 
            type="text" 
            placeholder="Search for Kuntal Care" 
            className="search-input"
          />
        </div>

        {/* Bag Icon Box */}
        <div className="bag-box">
          <img src={bagIcon} alt="bag" className="icon" />
        </div>
      </div>

    </div>
  );
}


export default SearchBox;
