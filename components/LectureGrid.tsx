import React, { useState } from 'react';
import { Lecture } from '../types';
import LectureCard from './LectureCard';
import LectureModal from './LectureModal';

interface LectureGridProps {
  lectures: Lecture[];
}

const LectureGrid: React.FC<LectureGridProps> = ({ lectures }) => {
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lectures.map((lecture) => (
          <LectureCard
            key={lecture.id}
            lecture={lecture}
            onReadMore={() => setSelectedLecture(lecture)}
          />
        ))}
      </div>
      {selectedLecture && (
        <LectureModal
          lecture={selectedLecture}
          onClose={() => setSelectedLecture(null)}
        />
      )}
    </>
  );
};

export default LectureGrid;
