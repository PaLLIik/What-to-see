export interface Movie {
  id: number
  title: string
  posterUrl: string
  description: string
  year: number
  content: string
}

export const initialMovies: Movie[] = [
  {
    id: 1,
    title: 'Убить Билла, часть 1',
    posterUrl: '/to kill beel.png',
    description: 'боевик, триллер, драма, криминал',
    year: 2003,
    content:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error, commodi? Laborum aliquam inventore neque vel velit itaque unde consequatur voluptas!',
  },
  {
    id: 2,
    title: 'Интерстеллар',
    posterUrl: '/interstellar.png',
    description: 'научная фантастика, приключения',
    year: 2014,
    content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis, nesciunt?',
  },
  {
    id: 3,
    title: 'Хищник',
    posterUrl: '/predator.jpg',
    description: 'боевик, фантастика',
    year: 1987,
    content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis, nesciunt?',
  },
  {
    id: 4,
    title: 'Убить Билла, часть 2',
    posterUrl: '/to kill beel.png',
    description: 'боевик, триллер, драма, криминал',
    year: 2007,
    content:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates, eos quisquam, architecto rerum voluptatem aperiam unde, iure maxime quasi porro magni in atque veritatis tenetur quos debitis odio neque hic!',
  },
  {
    id: 5,
    title: 'Планета сокровищь',
    posterUrl: 'Treasure planet.jpg',
    description: 'мультфильм, фантастика, приключения',
    year: 2005,
    content: 'Lorem ipsum dolor sit, amet',
  },
  {
    id: 6,
    title: 'Хищник против Чужого',
    posterUrl: '/predator.jpg',
    description: 'боевик, фантастика',
    year: 2008,
    content: '',
  },
]
