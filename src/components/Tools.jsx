import React from 'react';
import all from '../assets/All.png';
import hair from '../assets/Hair.png';
import skin from '../assets/Skin.png';
import digestion from '../assets/Stomach.png';
import bones from '../assets/Bones.png';
import immunity from '../assets/Immunity.png';
import more from '../assets/More.png';
import { useNavigate } from 'react-router-dom';

function Tools() {
    const navigate = useNavigate();

  return (
    <div className='tools bg-cream p-3'>
      <ul
        className='d-flex list-unstyled gap-4 m-0 p-0 justify-content-center'
        style={{
          overflowX: "auto",
          whiteSpace: "nowrap",
          flexWrap: "nowrap",
          justifyContent: "flex-start",
          paddingBottom: "5px"
        }}
      >
        <li className='text-center' onClick={() => navigate("/details")}>
          <img src={all} alt="All" />
          <p className='text-center small'>All</p>
        </li>

        <li className='text-center' onClick={() => navigate("/details#hair")}>
          <img
            src={hair}
            alt="Hair"
            style={{
              border: "white solid 3px",
              borderRadius: "100%",
              backgroundColor: "white"
            }}
          />
          <p className='text-center small'>Hair</p>
        </li>

        <li className='text-center' onClick={() => navigate("/details#skin")}>
          <img src={skin} alt="Skin" />
          <p className='text-center small'>Skin</p>
        </li>

        <li className='text-center' onClick={() => navigate("/details#digestion")}>
          <img src={digestion} alt="Digestion" />
          <p className='text-center small'>Digestion</p>
        </li>

        <li className='text-center' onClick={() => navigate("/details#bones")}>
          <img src={bones} alt="Bones" />
          <p className='text-center small'>Bones</p>
        </li>

        <li className='text-center' onClick={() => navigate("/details#immunity")}>
          <img src={immunity} alt="Immunity" />
          <p className='text-center small'>Immunity</p>
        </li>

        <li className='text-center' onClick={() => navigate("/details")}>
          <img src={more} alt="More" />
          <p className='text-center small'>More</p>
        </li>
      </ul>
    </div>
  );
}

export default Tools;
