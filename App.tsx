import React, { useState, useCallback } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { ArrowUpIcon } from './components/icons/ArrowUpIcon';
import { generateStyledImage } from './services/geminiService';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<string | null>(null);
  const [clothingImage1, setClothingImage1] = useState<string | null>(null);
  const [clothingImage2, setClothingImage2] = useState<string | null>(null);
  
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const canRunPrompt = personImage && clothingImage1 && clothingImage2;

  const handleRunPrompt = useCallback(async () => {
    if (!canRunPrompt) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateStyledImage(personImage, clothingImage1, clothingImage2);
      setGeneratedImage(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [personImage, clothingImage1, clothingImage2, canRunPrompt]);
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-7xl mb-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
          虛擬試衣間
        </h1>
        <p className="mt-2 text-slate-400">Upload your photo and clothing items to see the magic happen.</p>
      </header>
      
      <main className="w-full max-w-7xl flex-grow flex flex-col lg:flex-row gap-6">
        <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="md:col-span-2">
                 <ImageUpload 
                    label="人物照片" 
                    imageSrc={personImage} 
                    onImageUpload={setPersonImage}
                    className="aspect-[3/4]"
                 />
            </div>
            <ImageUpload 
                label="上衣" 
                imageSrc={clothingImage1} 
                onImageUpload={setClothingImage1}
                className="aspect-square"
            />
            <ImageUpload 
                label="褲子或裙子" 
                imageSrc={clothingImage2} 
                onImageUpload={setClothingImage2}
                className="aspect-square"
            />
        </div>

        <div className="lg:w-1/2 flex flex-col">
            <div className="relative flex-grow bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-700 flex items-center justify-center p-4 min-h-[300px] lg:min-h-full">
            {isLoading && (
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-400"></div>
                    <p className="text-lg font-medium text-slate-300">Generating your new look...</p>
                    <p className="text-sm text-slate-400">This may take a moment. Please wait.</p>
                </div>
            )}
            {error && (
                <div className="text-center text-red-400 p-4 bg-red-900/20 rounded-lg">
                    <h3 className="font-bold text-lg mb-2">Generation Failed</h3>
                    <p>{error}</p>
                </div>
            )}
            {!isLoading && !error && generatedImage && (
                <img src={generatedImage} alt="Generated result" className="object-contain w-full h-full max-h-[75vh] rounded-md"/>
            )}
             {!isLoading && !error && !generatedImage && (
                <div className="text-center text-slate-500">
                    <p className="text-lg font-semibold">Your generated image will appear here.</p>
                    <p>Upload all three images and press the "執行" button.</p>
                </div>
            )}

            <button
                onClick={handleRunPrompt}
                disabled={!canRunPrompt || isLoading}
                className="absolute bottom-4 right-4 h-14 w-14 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform enabled:hover:scale-110"
                aria-label="執行"
            >
                <ArrowUpIcon className="h-7 w-7"/>
            </button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
