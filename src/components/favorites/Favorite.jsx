import React from 'react'
import { useSelector } from 'react-redux'
import "./Favorite.css"
import CardMovie from '../card/CardMovie'

function Favorite() {
    const favorites = useSelector((state) => state.favorite)
  return (
    <div>
        <h2>filme favoritos</h2>
        <CardMovie movies={favorites}/>
    </div>
  )
}

export default Favorite