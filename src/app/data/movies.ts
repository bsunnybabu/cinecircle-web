
export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: number;
  description: string;
  image: string;
};

export const movies: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 9.2,
    description: "A journey beyond the stars to save humanity.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600"
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 9.0,
    description: "A city, a hero and the chaos of one man.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600"
  },
  {
    id: 3,
    title: "La La Land",
    year: 2016,
    genre: "Romance",
    rating: 8.5,
    description: "Two dreamers chasing love and ambition.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600"
  },
  {
    id: 4,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: 8.8,
    description: "Dreams within dreams. Reality is not what it seems.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600"
  },
  {
    id: 5,
    title: "The Grand Budapest Hotel",
    year: 2014,
    genre: "Drama",
    rating: 8.7,
    description: "An unforgettable adventure in a peculiar hotel.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=600"
  },
  {
    id: 6,
    title: "Joker",
    year: 2019,
    genre: "Drama",
    rating: 8.4,
    description: "A story about society, isolation and identity.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
  },
  {
    id: 7,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    rating: 9.3,
    description: "Hope can never truly be imprisoned.",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600"
  },
  {
    id: 8,
    title: "Spider-Man",
    year: 2002,
    genre: "Action",
    rating: 8.2,
    description: "With great power comes great responsibility.",
    image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=600"
  }
];
