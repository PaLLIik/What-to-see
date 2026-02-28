import { useState } from 'react'
import { createPortal } from 'react-dom'

type MovieCardProps = {
  title: string
  description: string
  posterUrl: string
  year: number
  content: string
}

export default function MovieCard({ title, year, description, posterUrl, content }: MovieCardProps) {
  const [liked, setLiked] = useState(false)
  const [viewed, setViewed] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const modal = (
    <div
      className={isModalOpen ? 'modal modal-movie modal-open' : 'modal modal-movie'}
      onClick={() => setIsModalOpen(false)}>
      <article className="modal-content modal-movie__content movie-card" onClick={e => e.stopPropagation()}>
        <img className="movie-card__poster" src={posterUrl} alt="" />
        <div className="movie-card__inf">
          <p className="movie-card__date">{year}</p>
          <p className="movie-card__named">{title}</p>
          <p className="movie-card__desc">{description}</p>
          <p className="movie-card__whatAbout">{content}</p>
        </div>
        <button type="button" className="modal-btn modal-movie__close" onClick={() => setIsModalOpen(false)}>
          Закрыть
        </button>
      </article>
    </div>
  )

  return (
    <>
      <li onClick={() => setIsModalOpen(true)} className="movie-card__li">
        <article className="movie-card">
          <img className="movie-card__poster" src={posterUrl} alt="" />
          <div className="movie-card__inf">
            <p className="movie-card__date">{year}</p>
            <p className="movie-card__named">{title}</p>
            <p className="movie-card__desc">{description}</p>
            <p className="movie-card__whatAbout movie-card__whatAbout_hidden">{content}</p>
          </div>
          <div className="movie-card__activities" onClick={e => e.stopPropagation()}>
            <svg
              className={liked ? 'movie-card__heart-icon active' : 'movie-card__heart-icon'}
              onClick={() => setLiked(!liked)}
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24">
              <path
                d="M3.34255 7.7779C3.5687 7.23194 3.90017 6.73586 4.31804 6.31799C4.7359 5.90012 5.23198 5.56865 5.77795 5.3425C6.32392 5.11635 6.90909 4.99995 7.50004 4.99995C8.09099 4.99995 8.67616 5.11635 9.22213 5.3425C9.7681 5.56865 10.2642 5.90012 10.682 6.31799L12 7.63599L13.318 6.31799C14.162 5.47407 15.3066 4.99997 16.5 4.99997C17.6935 4.99997 18.8381 5.47407 19.682 6.31799C20.526 7.16191 21.0001 8.30651 21.0001 9.49999C21.0001 10.6935 20.526 11.8381 19.682 12.682L12 20.364L4.31804 12.682C3.90017 12.2641 3.5687 11.7681 3.34255 11.2221C3.1164 10.6761 3 10.0909 3 9.49999C3 8.90904 3.1164 8.32387 3.34255 7.7779Z"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <button
              className={viewed ? 'movie-card__btn active' : 'movie-card__btn'}
              onClick={() => setViewed(!viewed)}>
              <p>{viewed ? 'Смотрел' : 'Смотреть'}</p>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M6.125 15.125L10.625 19.625L21.875 8.375"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </article>
      </li>
      {createPortal(modal, document.body)}
    </>
  )
}
