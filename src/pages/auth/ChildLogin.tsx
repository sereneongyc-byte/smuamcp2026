
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PinEntry from './PinEntry';

const ChildLogin: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const handleProfileSelect = (name: string) => {
    setSelectedProfile(name);
  };

  const handleClosePinEntry = () => {
    setSelectedProfile(null);
  };

  return (
    <div className="bg-background min-h-screen flex flex-col font-body-md text-on-background overflow-hidden">
      <header className="fixed top-0 w-full z-50 bg-surface shadow-sm flex justify-between items-center px-margin-mobile h-touch-target-min">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">SpellingRobot</h1>
        <div className="flex items-center gap-2 bg-surface-container-high px-4 py-1 rounded-full">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
            timer
          </span>
          <span className="font-label-caps text-label-caps text-on-surface">15:00</span>
        </div>
      </header>

      <main className="flex-1 mt-[48px] px-margin-mobile flex flex-col items-center justify-center relative">
        <div className="w-full max-w-lg space-y-10">
          <div className="text-center space-y-2">
            <img
              alt="Friendly Robot Mascot"
              className="w-24 h-24 mx-auto floating-robot"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCiWyXKjQ1fDA6akZ0gXfoYqmaIw-ldx0Zs8WgCFmIGYxftXri6ibETnH2sKDHWz-ORB_u5WH-UoAuLSijHzfnsUDGC1rXbZYA7nrPElI8NPjVTF4EtIFVnMzJkvqFebfwHvIADJ0cx7zizmKtjBVNxE2xyzR0mNKyPRgnpuxqIdR7SrlG-TCH-5yySyGPON-JcDw-HeAn_RV1SEpilDVRhEoemz2xB3d0ZlmDb9--uMMplQ52wwOwjy8zS3CbclcX_qUGD5JCjY"
            />
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Who is learning today?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Tap your profile to start!</p>
          </div>
          <div className="grid grid-cols-2 gap-gutter">
            <button
              className="profile-card group flex flex-col items-center bg-white p-6 rounded-lg shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border-b-4 border-primary hover:scale-102 transition-all duration-200 active:scale-95"
              onClick={() => handleProfileSelect('Leo')}
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-primary-fixed border-4 border-primary/20">
                <img
                  alt="Leo's Avatar"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrQSbsIPWk9HOzS9XH6A2ai0IjEDpgRqiPxRFQVsA0rPZJIdU6W07Cv--I5qkFI2O8YjJXMgfp8AjlSXkCHPMZq3-2zQeac-wb0iikrhi9kCL8hq-sQCAfSRRnp5B2Tqu9lm9Qkyn0dGXZc-UyihzzdLe5NM9U7YmSOVdE34NrVgj2ULVBTxnTz_AUVOs9R1jXjCnGMsWfUWTNrtfewsFo5YwnvpqD5xZ_3X-33xYHZZAwdCHHJoDc9Vl5Czr6L9eI8dqmV7VgQlY"
                />
              </div>
              <span className="font-headline-md text-headline-md text-on-surface">Leo</span>
              <span className="font-label-caps text-label-caps text-tertiary mt-1">Level 12</span>
            </button>
            <button
              className="profile-card group flex flex-col items-center bg-white p-6 rounded-lg shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border-b-4 border-tertiary hover:scale-102 transition-all duration-200 active:scale-95"
              onClick={() => handleProfileSelect('Maya')}
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-tertiary-fixed border-4 border-tertiary/20">
                <img
                  alt="Maya's Avatar"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi0AAW7AjWYQJLkM_saGeJtV9-g5vO85VIjsF9gWDeA6Ut1tr4kaWioAtTS0RIt3099KSIr_F-_OExFhI23DxrkroKbuPTjOvShqKho1w2r8oeLqVCaSwvgSXUWvAb0eWUYaWha0OC988e_DZHzHCq-qQHaJ-_PQLa9qNwvm2gnWVxQETPlLO-idbkvkhzjy5F7g-aiHH-qgX_sX_bKhJRjKd5aCi1FSX2ccWS8gIPuQLQpj-ux1dP7-tUFW8SClh2onhcOa39ReE"
                />
              </div>
              <span className="font-headline-md text-headline-md text-on-surface">Maya</span>
              <span className="font-label-caps text-label-caps text-tertiary mt-1">Level 8</span>
            </button>
            <button
              className="profile-card group flex flex-col items-center bg-white p-6 rounded-lg shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border-b-4 border-secondary hover:scale-102 transition-all duration-200 active:scale-95"
              onClick={() => handleProfileSelect('Sam')}
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-secondary-fixed border-4 border-secondary/20">
                <img
                  alt="Sam's Avatar"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmT4oFK2PR_-oIo6lSXxbhSDHehoKNuWRG1W5LcaiYZbQSDLk3pRj_y35wSSqjlAgCzjpEbbgOKp_5uE65-nDQRvJNA3S0DH7OLnJHUopQg33YHcEAl-DAkbW1lRRZuaeN5Zkqjr34RD8vGRk1-hYQgEwSZh1LCZycTJezvptJCO3kr6GA4OQhXAyMKWl1GuMdOfiZVZhxo5id2SgT_Vc9WWS2JW8t30j3gj1joAxkqp13_Rc4soPLCiL5TncDg5wPGqls8j_C2eE"
                />
              </div>
              <span className="font-headline-md text-headline-md text-on-surface">Sam</span>
              <span className="font-label-caps text-label-caps text-tertiary mt-1">Level 5</span>
            </button>
            <button className="profile-card flex flex-col items-center justify-center bg-surface-container border-2 border-dashed border-outline-variant p-6 rounded-lg hover:bg-surface-variant transition-colors group">
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-outline-variant/20 mb-3 group-hover:bg-primary/10">
                <span className="material-symbols-outlined text-outline text-4xl group-hover:text-primary">add</span>
              </div>
              <span className="font-label-caps text-label-caps text-on-surface-variant group-hover:text-primary">Add Child</span>
            </button>
          </div>
        </div>
        {selectedProfile && <PinEntry name={selectedProfile} onClose={handleClosePinEntry} />}
      </main>

      <footer className="mb-margin-mobile px-margin-mobile flex justify-center">
        <Link to="/parent-dashboard" className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">settings</span>
          <span className="font-label-caps text-label-caps">Parental Controls</span>
        </Link>
      </footer>
    </div>
  );
};

export default ChildLogin;
