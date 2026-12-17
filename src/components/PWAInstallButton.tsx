import React, { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className={`inline-flex items-center gap-1.5 font-bold text-[#163022] bg-[#FEF3C7] hover:bg-[#FDE68A] border-2 border-[#F59E0B] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-2 text-xs' : 'px-4 py-2 text-xs'
        }`}
      >
        <Download className="w-4 h-4 text-[#B45309]" />
        <span>Add to Home Screen</span>
      </button>
    );
  }

  // Always offer an intuitive Add-to-Home-Screen helper on iOS/iPadOS Safari or browsers without native prompt
  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={`inline-flex items-center gap-1.5 font-bold text-[#163022] bg-[#FFFDF8] hover:bg-[#FEF9C3] border-2 border-[#D7E6CA] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-2 text-xs' : 'px-4 py-2 text-xs'
        }`}
      >
        <Smartphone className="w-4 h-4 text-[#16A34A]" />
        <span>Add to Home Screen</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#163022]/55 backdrop-blur-xs p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-[#FFFDF8] border-2 border-[#D7E6CA] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/apple-touch-icon.png"
                  alt="StarClan Math Home Screen Icon"
                  className="w-14 h-14 rounded-2xl border-2 border-[#F59E0B] shadow-sm shrink-0"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-[#163022]">
                    Add StarClan Math Icon
                  </h3>
                  <p className="text-xs font-semibold text-[#567361]">
                    Jessica &amp; Brightheart Home Screen App
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-xl text-[#567361] hover:bg-[#EEF6E7] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-[#355242] font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Tap the{' '}
                    <strong className="inline-flex items-center gap-1 text-[#163022]">
                      <Share className="w-3.5 h-3.5" /> Share
                    </strong>{' '}
                    button in your Safari toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Scroll down and tap{' '}
                    <strong className="text-[#163022]">Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Tap <strong className="text-[#163022]">Add</strong> — Jessica
                    &amp; Brightheart’s icon will appear right on your Home Screen!
                  </span>
                </li>
              </ol>
            ) : (
              <p className="text-sm text-[#355242] font-medium leading-relaxed">
                Open your browser menu and choose{' '}
                <strong className="text-[#163022]">Install App</strong> or{' '}
                <strong className="text-[#163022]">Add to Home Screen</strong> to
                save StarClan Math with Jessica &amp; Brightheart’s icon!
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] border-b-4 border-[#14532D] text-white text-sm font-bold cursor-pointer transition-all"
            >
              Got It!
            </button>
          </div>
        </div>
      )}
    </>
  );
};
