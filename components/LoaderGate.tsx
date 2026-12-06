'use client';

import { useEffect, useState } from 'react';
import LoaderScreen from '@/components/LoaderScreen';
import { LoaderProvider, useLoader } from '@/components/LoaderContext';

export default function LoaderGate({ children }: { children: React.ReactNode }) {
  return (
    <LoaderProvider>
      <LoaderGateInner>{children}</LoaderGateInner>
    </LoaderProvider>
  );
}

function LoaderGateInner({ children }: { children: React.ReactNode }) {
  const [showLoader, setShowLoader] = useState(true);
  const { setIsLoaded } = useLoader();

  // The loader screen is desktop-only (hidden below 768px). On phones, show the hero straight away.
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsLoaded(true);
      setShowLoader(false);
    }
  }, [setIsLoaded]);

  return (
    <>
      {showLoader && (
        <LoaderScreen
          onStartCollapse={() => {
            setIsLoaded(true);
          }}
          onComplete={() => {
            setShowLoader(false);
          }}
        />
      )}
      {children}
    </>
  );
}

