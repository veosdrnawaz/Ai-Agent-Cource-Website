import React, { useState } from 'react';
import { editImageWithPrompt, analyzeImageWithPrompt, performGroundedSearch, runGeneralTask } from '../services/geminiService';
import { GroundingChunk } from '../types';

const ToolCard: React.FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-[#01411C] mb-2">{title}</h3>
        <p className="text-sm text-gray-500 mb-4">{description}</p>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

const AITools: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [editPrompt, setEditPrompt] = useState('Add a retro filter');
    const [editedImage, setEditedImage] = useState<string | null>(null);

    const [analysisFile, setAnalysisFile] = useState<File | null>(null);
    const [analysisPrompt, setAnalysisPrompt] = useState('What is in this image?');
    const [analysisResult, setAnalysisResult] = useState('');

    const [searchPrompt, setSearchPrompt] = useState('Who won the most medals in Paris Olympics 2024?');
    const [searchResult, setSearchResult] = useState<{ text: string; sources: GroundingChunk[] } | null>(null);

    const [generalPrompt, setGeneralPrompt] = useState('Write a short poem about rain in Lahore.');
    const [generalResult, setGeneralResult] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setFile: (file: File | null) => void) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleEditImage = async () => {
        if (!imageFile || !editPrompt) return;
        setIsLoading(true);
        setEditedImage(null);
        try {
            const result = await editImageWithPrompt(imageFile, editPrompt);
            setEditedImage(result);
        } catch (error) {
            alert('Error editing image. See console for details.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnalyzeImage = async () => {
        if (!analysisFile || !analysisPrompt) return;
        setIsLoading(true);
        setAnalysisResult('');
        try {
            const result = await analyzeImageWithPrompt(analysisFile, analysisPrompt);
            setAnalysisResult(result);
        } catch (error) {
            alert('Error analyzing image. See console for details.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!searchPrompt) return;
        setIsLoading(true);
        setSearchResult(null);
        try {
            const result = await performGroundedSearch(searchPrompt);
            setSearchResult(result);
        } catch (error) {
            alert('Error with search. See console for details.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGeneralTask = async () => {
        if (!generalPrompt) return;
        setIsLoading(true);
        setGeneralResult('');
        try {
            const result = await runGeneralTask(generalPrompt);
            setGeneralResult(result);
        } catch (error) {
            alert('Error with task. See console for details.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h2 className="text-4xl font-bold text-center text-[#01411C] mb-8">AI Playground</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Image Editing */}
                <ToolCard title="Image Editor" description="Use text prompts to edit your images with Gemini 2.5 Flash Image.">
                    <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setImageFile)} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
                    <input type="text" value={editPrompt} onChange={e => setEditPrompt(e.target.value)} placeholder="e.g., Add a retro filter" className="w-full p-2 border rounded" />
                    <button onClick={handleEditImage} disabled={isLoading || !imageFile} className="w-full bg-[#01411C] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#025c26] disabled:bg-gray-400">Edit Image</button>
                    {isLoading && <p className="text-center">Processing...</p>}
                    {editedImage && <img src={editedImage} alt="Edited result" className="rounded-lg mt-4" />}
                </ToolCard>

                {/* Image Analysis */}
                <ToolCard title="Image Analyzer" description="Upload a photo and ask questions about it using Gemini 2.5 Flash.">
                    <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setAnalysisFile)} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
                    <input type="text" value={analysisPrompt} onChange={e => setAnalysisPrompt(e.target.value)} placeholder="e.g., What is the main color in this photo?" className="w-full p-2 border rounded" />
                    <button onClick={handleAnalyzeImage} disabled={isLoading || !analysisFile} className="w-full bg-[#01411C] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#025c26] disabled:bg-gray-400">Analyze Image</button>
                    {isLoading && <p className="text-center">Analyzing...</p>}
                    {analysisResult && <div className="p-4 bg-gray-100 rounded-lg mt-4">{analysisResult}</div>}
                </ToolCard>

                {/* Search Grounding */}
                <ToolCard title="Up-to-Date Search" description="Get accurate and current information with Google Search grounding.">
                    <input type="text" value={searchPrompt} onChange={e => setSearchPrompt(e.target.value)} placeholder="Ask a question about recent events..." className="w-full p-2 border rounded" />
                    <button onClick={handleSearch} disabled={isLoading} className="w-full bg-[#01411C] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#025c26] disabled:bg-gray-400">Search</button>
                    {isLoading && <p className="text-center">Searching...</p>}
                    {searchResult && (
                        <div className="p-4 bg-gray-100 rounded-lg mt-4 space-y-4">
                            <p>{searchResult.text}</p>
                            {searchResult.sources.length > 0 && (
                                <div>
                                    <h4 className="font-semibold text-sm">Sources:</h4>
                                    <ul className="list-disc list-inside text-xs">
                                        {searchResult.sources.map((source, index) => (
                                            source.web && <li key={index}><a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{source.web.title}</a></li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}
                </ToolCard>

                {/* General Tasks */}
                <ToolCard title="Quick Tasks" description="Use Gemini Flash-Lite for fast responses on all sorts of tasks.">
                    <textarea value={generalPrompt} onChange={e => setGeneralPrompt(e.target.value)} rows={3} placeholder="Ask me anything..." className="w-full p-2 border rounded" />
                    <button onClick={handleGeneralTask} disabled={isLoading} className="w-full bg-[#01411C] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#025c26] disabled:bg-gray-400">Get Answer</button>
                    {isLoading && <p className="text-center">Thinking...</p>}
                    {generalResult && <div className="p-4 bg-gray-100 rounded-lg mt-4 whitespace-pre-wrap">{generalResult}</div>}
                </ToolCard>
            </div>
        </div>
    );
};

export default AITools;