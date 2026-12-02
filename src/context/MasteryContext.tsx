import React, { createContext, useContext } from 'react';

export interface MasteryBookmarkInput {
  id: string;
  titleEn: string;
  titleAr: string;
  snippet?: string;
}

export interface MasteryContextValue {
  awardPoints: (
    delta: number,
    key: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void;
  bookmarkScenario?: (scenario: MasteryBookmarkInput) => void;
  isBookmarked?: (id: string) => boolean;
}

const noop = () => {
  // default fallback outside provider
};

const MasteryContext = createContext<MasteryContextValue>({
  awardPoints: noop,
});

export const MasteryProvider: React.FC<{
  value: MasteryContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => {
  return <MasteryContext.Provider value={value}>{children}</MasteryContext.Provider>;
};

export const useMasteryContext = () => useContext(MasteryContext);
