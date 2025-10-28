import React, { useState } from 'react';
import { Lecture, Character, StorySetting, PakistaniCity, ExampleType } from '../../types';
import { generateStoryFromPrompt, generateCoverImage } from '../../services/geminiService';

interface AdminPanelProps {
  lectures: Lecture[];
  onSave: (lectures: Lecture[]) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ lectures, onSave }) => {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [characters, setCharacters] = useState<Character[]>([Character.Toqeer, Character.Lubna, Character.Ahmad]);
  const [setting, setSetting] = useState<StorySetting>(StorySetting.School);
  const [city, setCity] = useState<PakistaniCity>(PakistaniCity.Lahore);
  const [exampleType, setExampleType] = useState<ExampleType>(ExampleType.Education);
  
  const [generatedStory, setGeneratedStory] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleGenerateStory = async () => {
    if (!topic) {
      setStatus('Please enter a topic to generate a story.');
      return;
    }
    setIsLoading(true);
    setStatus('Generating story with AI... thora sa waqt lagega...');
    try {
      const story = await generateStoryFromPrompt(topic, characters, setting, city, exampleType);
      setGeneratedStory(story);
      setStatus('Story generated successfully!');
    } catch (error) {
      setStatus('Error generating story. Please check console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!title) {
        setStatus('Please enter a lecture title for the image context.');
        return;
    }
    setIsLoading(true);
    setStatus('Generating cover image... AI artist at work...');
    try {
      const imageUrl = await generateCoverImage(title, setting);
      if(imageUrl) {
        setGeneratedImage(imageUrl);
        setStatus('Image generated successfully!');
      } else {
        setStatus('Could not generate image. Please try again.');
      }
    } catch (error) {
        setStatus('Error generating image. Please check console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveLecture = () => {
    if (!title || !generatedStory) {
        setStatus('Title and story are required to save.');
        return;
    }
    const newLecture: Lecture = {
        id: new Date().toISOString(),
        title,
        story: generatedStory,
        coverImage: generatedImage || 'https://picsum.photos/800/600',
        readTime: Math.ceil(generatedStory.split(' ').length / 200), // a_khaas_andaza
        fileCount: 1,
    };
    onSave([...lectures, newLecture]);
    setStatus('Lecture saved successfully!');
    // Reset form
    setTitle('');
    setTopic('');
    setGeneratedStory('');
    setGeneratedImage('');
  };

  const handleDeleteLecture = (id: string) => {
    if(window.confirm('Are you sure you want to delete this lecture?')) {
        onSave(lectures.filter(l => l.id !== id));
        setStatus('Lecture deleted.');
    }
  }

  // Helper for Enum to Options
  const enumToOptions = <T extends {}>(e: T) => Object.values(e).map(value => ({ value, label: value }));

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h2 className="text-3xl font-bold text-[#01411C] mb-6">New Lecture Creator</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h3 className="text-xl font-semibold mb-4">1. Lecture Details</h3>
          <div>
            <label className="block font-medium">Lecture Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border rounded"/>
          </div>
          <div>
            <label className="block font-medium">Main Concept/Topic</label>
            <input type="text" value={topic} onChange={e => setTopic(e.target.value)} className="w-full p-2 border rounded"/>
          </div>
          {/* ... other form inputs ... */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium">Story Setting</label>
              <select value={setting} onChange={e => setSetting(e.target.value as StorySetting)} className="w-full p-2 border rounded">
                {enumToOptions(StorySetting).map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-medium">Pakistani City</label>
              <select value={city} onChange={e => setCity(e.target.value as PakistaniCity)} className="w-full p-2 border rounded">
                {enumToOptions(PakistaniCity).map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block font-medium">Example Type</label>
            <select value={exampleType} onChange={e => setExampleType(e.target.value as ExampleType)} className="w-full p-2 border rounded">
              {enumToOptions(ExampleType).map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </div>
          <button onClick={handleGenerateStory} disabled={isLoading} className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400">
            {isLoading ? 'Generating...' : 'Generate Story with AI'}
          </button>
        </div>
        
        {/* Generated Content Section */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h3 className="text-xl font-semibold mb-4">2. Generated Content</h3>
          <textarea
            value={generatedStory}
            onChange={e => setGeneratedStory(e.target.value)}
            rows={10}
            className="w-full p-2 border rounded"
            placeholder="Generated story will appear here..."
          />
          {generatedImage && <img src={generatedImage} alt="Generated Cover" className="w-full h-48 object-cover rounded"/>}
           <button onClick={handleGenerateImage} disabled={isLoading} className="w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-400">
            {isLoading ? 'Generating...' : 'Generate Cover Image'}
          </button>
          <button onClick={handleSaveLecture} disabled={isLoading} className="w-full bg-[#01411C] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#025c26] transition-colors disabled:bg-gray-400">
            Save Lecture
          </button>
          {status && <p className="text-center text-sm font-semibold p-2 bg-gray-100 rounded">{status}</p>}
        </div>
      </div>

      {/* Existing Lectures List */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-[#01411C] mb-6">Existing Lectures</h2>
        <div className="space-y-4">
          {lectures.map(lecture => (
            <div key={lecture.id} className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
              <p className="font-semibold">{lecture.title}</p>
              <button onClick={() => handleDeleteLecture(lecture.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;