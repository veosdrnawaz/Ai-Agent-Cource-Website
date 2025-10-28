import React from 'react';
import { Lecture } from '../types';

interface LectureModalProps {
  lecture: Lecture;
  onClose: () => void;
}

const parseMarkdownTable = (markdown: string) => {
  const lines = markdown.trim().split('\n');
  if (lines.length < 2) return null;

  const headers = lines[0].split('|').map(h => h.trim()).filter(Boolean);
  const rows = lines.slice(2).map(line => line.split('|').map(cell => cell.trim()).filter(Boolean));

  return (
    <div className="overflow-x-auto my-4">
      <table className="min-w-full divide-y divide-gray-200 border border-gray-300">
        <thead className="bg-gray-50">
          <tr>
            {headers.map((header, i) => (
              <th key={i} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


const LectureModal: React.FC<LectureModalProps> = ({ lecture, onClose }) => {
    const renderContent = () => {
    const parts = lecture.story.split('## 🎯 Simple Summary');
    const mainStory = parts[0];
    const rest = parts.length > 1 ? parts[1].split('🔑 Key Takeaways:') : [];
    const tableMarkdown = rest.length > 0 ? rest[0] : '';
    const takeaways = rest.length > 1 ? rest[1] : '';

    return (
      <>
        {mainStory.split('\n').map((line, i) => (
          <p key={i} className={`mb-2 ${line.startsWith('📖') || line.startsWith('💡') ? 'font-bold mt-4' : ''}`}>{line}</p>
        ))}
        {tableMarkdown && (
          <>
            <h2 className="text-xl font-bold text-[#01411C] mt-6 mb-2">🎯 Simple Summary</h2>
            {parseMarkdownTable(tableMarkdown)}
          </>
        )}
        {takeaways && (
            <>
                <h2 className="text-xl font-bold text-[#01411C] mt-6 mb-2">🔑 Key Takeaways:</h2>
                <ul className="list-disc list-inside space-y-2">
                    {takeaways.trim().split('\n').map((item, index) => (
                        <li key={index}>{item.replace('-', '').trim()}</li>
                    ))}
                </ul>
            </>
        )}
      </>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl h-full max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold text-[#01411C]">{lecture.title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto">
          <img src={lecture.coverImage} alt={lecture.title} className="w-full h-64 object-cover rounded-lg mb-6"/>
          <div className="prose max-w-none text-gray-800">
            {renderContent()}
          </div>
        </div>
        <div className="p-4 border-t mt-auto">
             <button onClick={onClose} className="w-full bg-[#01411C] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#025c26] transition-colors">
                Close
             </button>
        </div>
      </div>
    </div>
  );
};

export default LectureModal;
