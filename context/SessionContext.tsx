import React, { createContext, useContext, useState, PropsWithChildren } from 'react';

const SessionContext = createContext<{ 
  sessionId: string | null; 
  setSessionId: (id: string) => void; 
} | null>(null);

export const SessionProvider = ({ children }: PropsWithChildren) => {
  const [sessionId, setSessionId] = useState<string | null>(null);

  return (
    <SessionContext.Provider value={{ sessionId, setSessionId }}>
      {children}
    </SessionContext.Provider>
  );
};


export const useSession = () => {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
};

