import React from 'react';

type StreamingPlayerProps = {
  videoUrl: string;
};

const StreamingPlayer: React.FC<StreamingPlayerProps> = ({ videoUrl }) => {
  return (
    <div className="flex justify-center items-center bg-black w-full h-screen">
      <video controls className="w-full max-w-4xl h-auto">
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default StreamingPlayer;