interface ProgressBarProps {
  progress: number; // 0 a 100
}

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div>
      <p>Progresso: {progress}%</p>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className="bg-blue-500 h-4 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
