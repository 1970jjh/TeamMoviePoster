import React from 'react';
import { GeneratedPoster } from '../types';

interface PosterDisplayProps {
  poster: GeneratedPoster | null;
  isGenerating: boolean;
  error: string | null;
  isDarkMode: boolean;
}

const PosterDisplay: React.FC<PosterDisplayProps> = ({ poster, isGenerating, error, isDarkMode }) => {

  const handleDownload = () => {
    if (poster) {
      const link = document.createElement('a');
      link.href = poster.imageUrl;
      link.download = `team-poster-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="h-full flex flex-col relative">
       {/* Background Grid Pattern for Display Area */}
      <div className={`absolute inset-0 rounded-2xl pointer-events-none opacity-20 bg-[size:40px_40px] ${
        isDarkMode
          ? 'bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] border-2 border-white/10'
          : 'bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] border-2 border-black/5'
      }`} />

      {/* Main Content Area */}
      <div className="flex-grow flex items-center justify-center min-h-[300px] sm:min-h-[500px] lg:min-h-[600px] p-4 sm:p-6">

        {/* State 1: Empty */}
        {!poster && !isGenerating && !error && (
          <div className={`text-center flex flex-col items-center px-4 ${isDarkMode ? 'opacity-50' : 'opacity-60'}`}>
            <div className="relative mb-4 sm:mb-6">
              <svg className={`w-16 h-16 sm:w-20 sm:h-20 ${isDarkMode ? 'text-white/20' : 'text-black/10'}`} fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="absolute -bottom-2 -right-2 w-7 h-7 sm:w-8 sm:h-8 bg-purple-500 rounded-lg flex items-center justify-center animate-bounce shadow-lg text-sm sm:text-base">
                ✨
              </div>
            </div>
            <h3 className={`text-base sm:text-xl font-bold mb-1.5 sm:mb-2 ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>포스터가 여기에 표시됩니다</h3>
            <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>위 양식을 작성하고 생성 버튼을 누르세요.</p>
          </div>
        )}

        {/* State 2: Generating */}
        {isGenerating && (
          <div className="text-center z-10 px-4">
            <div className={`relative w-32 h-48 sm:w-40 sm:h-60 mx-auto mb-6 sm:mb-8 rounded-lg border overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.3)] ${
              isDarkMode ? 'bg-black/40 border-white/10' : 'bg-white/80 border-purple-200'
            }`}>
               <div className="absolute inset-0 bg-gradient-to-t from-transparent via-purple-500/20 to-transparent animate-scan" style={{ animationDuration: '2s', animationIterationCount: 'infinite' }} />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                 <span className="text-4xl sm:text-5xl animate-pulse">🎬</span>
               </div>
            </div>
            <h3 className="text-xl sm:text-2xl font-black mb-1.5 sm:mb-2 animate-pulse bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">AI가 촬영 중...</h3>
            <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>팀원들을 영화 속 주인공으로 캐스팅하고 있습니다.</p>
          </div>
        )}

        {/* State 3: Error */}
        {error && (
          <div className="text-center max-w-md p-4 sm:p-6 mx-4 glass-panel rounded-xl border border-red-500/30 bg-red-500/10 shadow-lg">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">💥</div>
            <h3 className="text-base sm:text-lg font-bold text-red-500 mb-1.5 sm:mb-2">오류가 발생했습니다</h3>
            <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-white/80' : 'text-slate-800'}`}>{error}</p>
          </div>
        )}

        {/* State 4: Success */}
        {poster && !isGenerating && (
          <div className="relative group perspective-1000 w-full flex flex-col items-center">
             <div className="relative rounded-lg overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border-4 sm:border-[8px] border-white transition-transform duration-500 sm:hover:rotate-y-2 sm:hover:scale-[1.02]">
                <img
                  src={poster.imageUrl}
                  alt="Generated Team Poster"
                  className="max-h-[50vh] sm:max-h-[60vh] lg:max-h-[70vh] w-auto object-cover aspect-[3/4]"
                />

                {/* Download Overlay - Always visible on mobile, hover on desktop */}
                <div className="sm:absolute sm:inset-0 sm:bg-black/60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-center justify-center sm:backdrop-blur-sm">
                </div>
             </div>

             {/* Download Button - Always visible below image on mobile */}
             <button
              onClick={handleDownload}
              className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-y-4 sm:group-hover:translate-y-0 transition-all duration-300 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3.5 sm:py-3 px-8 sm:px-8 rounded-full shadow-xl active:scale-95 sm:hover:scale-110 flex items-center gap-2.5 sm:gap-2 text-base sm:text-sm"
             >
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
               포스터 다운로드
             </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scan {
          animation-name: scan;
          animation-timing-function: linear;
        }
      `}</style>
    </div>
  );
};

export default PosterDisplay;
