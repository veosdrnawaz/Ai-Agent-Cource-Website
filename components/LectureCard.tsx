import React from 'react';
import { Lecture } from '../types';

interface LectureCardProps {
  lecture: Lecture;
  onReadMore: () => void;
}

const LectureCard: React.FC<LectureCardProps> = ({ lecture, onReadMore }) => {
  const storyPreview = lecture.story.split('\n').slice(0, 8).join('\n') + '...';

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col">
      <img
        className="w-full h-48 object-cover"
        src={lecture.coverImage}
        alt={lecture.title}
        loading="lazy"
      />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-[#01411C]">{lecture.title}</h3>
        
        <div className="flex items-center text-xs text-gray-500 mt-2 space-x-4">
          <span>⏱️ {lecture.readTime} min read</span>
          <span>📥 {lecture.fileCount} files</span>
        </div>

        <p className="text-sm text-gray-600 mt-4 flex-grow">
          <span className="font-semibold">Story Preview:</span>
          <br/>
          {storyPreview.substring(0, 100)}...
        </p>

        <div className="mt-6 flex gap-4">
          <button
            onClick={onReadMore}
            className="w-full bg-[#01411C] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#025c26] transition-colors"
          >
            Read Full Story
          </button>
          <button className="w-full bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default LectureCard;