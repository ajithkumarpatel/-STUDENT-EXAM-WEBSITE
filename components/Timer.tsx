
import React, { useState, useEffect } from 'react';

interface TimerProps {
  durationInMinutes: number;
  onExpire: () => void;
}

const Timer: React.FC<TimerProps> = ({ durationInMinutes, onExpire }) => {
  const [secondsLeft, setSecondsLeft] = useState(durationInMinutes * 60);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onExpire();
      return;
    }

    const intervalId = setInterval(() => {
      setSecondsLeft(prevSeconds => prevSeconds - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  
  const isLowTime = secondsLeft <= 60;

  return (
    <div className={`text-xl font-bold px-4 py-2 rounded-lg ${isLowTime ? 'text-red-600 bg-red-100' : 'text-gray-800 bg-gray-100'}`}>
      Time Left: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </div>
  );
};

export default Timer;
