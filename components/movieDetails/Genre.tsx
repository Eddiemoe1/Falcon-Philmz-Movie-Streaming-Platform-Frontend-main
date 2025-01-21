'use client';
import React from 'react';

interface GenreCardProps {
  title: string;
  description: string;
  imageUrl: string;
}

const GenreCard: React.FC<GenreCardProps> = ({ title, description, imageUrl }) => (
  <div className="relative group overflow-hidden rounded-lg cursor-pointer">
    <div className="aspect-w-16 aspect-h-9 w-full">
      <img 
        src={imageUrl} 
        alt={title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
        <div className="absolute bottom-4 left-4 text-white">
          <h2 className="text-2xl font-bold mb-2">{title}</h2>
          <p className="text-sm text-gray-300">{description}</p>
        </div>
      </div>
    </div>
  </div>
);

const GenreGrid = () => {
  const genres = [
    {
      title: "Fantasy",
      description: "Game of Thrones, Stranger Things, Built To Last, Escape The Fate, more...",
      imageUrl: "/images/G.O.T.jpg"
    },
    {
      title: "Comedy",
      description: "We're The Millers, 30 Minutes Less, Rides Mafia, Dumb & Dumber, Bad Moms, more...",
      imageUrl: "/images/comedy.jpg"
    },
    {
      title: "Action",
      description: "John Wick, America Assassin, Angel Has Fallen, Mission Impossible, Terminator, more...",
      imageUrl: "/images/john.jpg"
    },
    {
      title: "Thriller",
      description: "Se7en, From Hell, Delirium, The Gift, The Guilty, Eden Lake, Orphan, Hush, The Prodigy, more...",
      imageUrl: "/images/thriller1.jpg"
    },
    {
      title: "Drama",
      description: "The World We Make, Titanic, Widows, A Walk To Remember, Me Before You, Twilighters, More...",
      imageUrl: "/images/drama.jpeg"
    },
    {
      title: "Sci-fi",
      description: "Avatar, District 9, Valerian, Life, Star Wars, The Day The Earth Stood Still, Riddick, More...",
      imageUrl: "/images/sci-fi.jpeg"
    }
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Discover Your Next Favorite
        </h1>
        <p className="text-gray-600 text-lg">
          Explore our collection of handpicked genres and immersive stories
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {genres.map((genre) => (
          <GenreCard
            key={genre.title}
            title={genre.title}
            description={genre.description}
            imageUrl={genre.imageUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default GenreGrid;