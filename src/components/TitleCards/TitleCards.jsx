import React, { useEffect, useRef, useState } from 'react';
import './TitleCards.css';
import cards_data from '../../assets/cards/Cards_data'
import {Link} from 'react-router-dom'

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMGMwMzIzODExOTUyOTcyN2Q3MDUxODFmZWVlYjY5ZSIsIm5iZiI6MTc2MDUwNzg2Ni43NDcsInN1YiI6IjY4ZWYzN2RhMWEwYTNiM2JlMzA3NTBiYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.tPmGYcscF8xrH8f9Rh5v9q8H-wTbIG6_ELvd_cheg5U'
    }
  };

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => {
      console.log(res.results); // 👈 See all fields here
      setApiData(res.results);
    })
    .catch(err => console.error(err));

  const currentRef = cardsRef.current;
  currentRef.addEventListener('wheel', handleWheel);

  return () => {
    currentRef.removeEventListener('wheel', handleWheel);
  };
}, []);

  // useEffect(() => {
  //   fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
  //     .then(res => res.json()) 
      
  //     .then(res => setApiData(res.results))
  //     .catch(err => console.error(err));

      



  //   const currentRef = cardsRef.current;
  //   currentRef.addEventListener('wheel', handleWheel);

   
  //   return () => {
  //     currentRef.removeEventListener('wheel', handleWheel);
  //   };
  // }, []);

  return (
    <div className='title-cards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>


        {apiData.map((card, index) => {
  return (
    <Link to={`/player/${card.id}`} className="card" key={index}>
  <img src={'https://image.tmdb.org/t/p/w500' + card.backdrop_path} alt={card.title} />
  <p>{card.title}</p>
</Link>

  );
})}

        {/* {apiData.map((card, index) => {
          return (
            <Link to={`/player/${cardsRef.id}`} className="card" key={index}>
              <img src={'https://image.tmdb.org/t/p/w500' + card.backdrop_path} alt="" />       
              <p>{card.title}</p>
             
            </Link>
          );
        })} */}
      </div>
    </div>
  );
};

export default TitleCards;

