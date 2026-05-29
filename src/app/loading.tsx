export default function Loading() {
  return (
    <div className="w-full h-[80vh] flex flex-col items-center justify-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Outer glowing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-secondary animate-spin opacity-80" style={{ animationDuration: '1.5s' }}></div>
        
        {/* Inner reverse spinning ring */}
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-primary border-l-secondary animate-spin opacity-60" style={{ animationDuration: '1s', animationDirection: 'reverse' }}></div>
        
        {/* Center glowing dot */}
        <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_#06b6d4] animate-pulse"></div>
      </div>
      <p className="mt-6 text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-pulse">
        Loading...
      </p>
    </div>
  );
}
