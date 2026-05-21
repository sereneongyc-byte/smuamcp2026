
import React, { useState } from 'react';

interface PinEntryProps {
  name: string;
  onClose: () => void;
}

const PinEntry: React.FC<PinEntryProps> = ({ name, onClose }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handlePinInput = (digit: string) => {
    if (pin.length < 4) {
      setPin(pin + digit);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const handleSubmit = () => {
    // TODO: Validate PIN
    if (pin === '1234') {
      // Simulate successful login
      alert('Welcome!');
      onClose();
    } else {
      setError('IncoPIN');
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center">
      <button onClick={onClose} className="absolute top-4 right-4 text-on-surface-variant">
        <span className="material-symbols-outlined">close</span>
      </button>
      <h2 className="font-headline-lg-mobile text-on-surface mb-4">Hi {name}!</h2>
      <p className="font-body-md text-on-surface-variant mb-8">Enter your secret code</p>

      <div className="flex gap-4 mb-8">
        <div className={`w-4 h-4 rounded-full ${pin.length >= 1 ? 'bg-primary' : 'bg-surface-container-high'}`}></div>
        <div className={`w-4 h-4 rounded-full ${pin.length >= 2 ? 'bg-primary' : 'bg-surface-container-high'}`}></div>
        <div className={`w-4 h-4 rounded-full ${pin.length >= 3 ? 'bg-primary' : 'bg-surface-container-high'}`}></div>
        <div className={`w-4 h-4 rounded-full ${pin.length >= 4 ? 'bg-primary' : 'bg-surface-container-high'}`}></div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[...'123456789'].map((digit) => (
          <button key={digit} onClick={() => handlePinInput(digit)} className="w-16 h-16 rounded-full bg-surface-container-high text-on-surface font-headline-md">
            {digit}
          </button>
        ))}
        <button onClick={handleDelete} className="w-16 h-16 rounded-full bg-surface-container-high text-on-surface font-headline-md">
          <span className="material-symbols-outlined">backspace</span>
        </button>
        <button onClick={() => handlePinInput('0')} className="w-16 h-16 rounded-full bg-surface-container-high text-on-surface font-headline-md">
          0
        </button>
        <button onClick={handleSubmit} className="w-16 h-16 rounded-full bg-primary text-on-primary font-headline-md">
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
      {error && <p className="text-error mt-4">{error}</p>}
    </div>
  );
};

export default PinEntry;
