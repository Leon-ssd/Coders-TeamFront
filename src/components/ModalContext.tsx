"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface ModalContextValue {
  isContactOpen: boolean;
  isToolsOpen: boolean;
  openContactModal: () => void;
  closeContactModal: () => void;
  openToolsModal: () => void;
  closeToolsModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  const openContactModal = useCallback(() => {
    setIsToolsOpen(false);
    setIsContactOpen(true);
  }, []);

  const closeContactModal = useCallback(() => {
    setIsContactOpen(false);
  }, []);

  const openToolsModal = useCallback(() => {
    setIsContactOpen(false);
    setIsToolsOpen(true);
  }, []);

  const closeToolsModal = useCallback(() => {
    setIsToolsOpen(false);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        isContactOpen,
        isToolsOpen,
        openContactModal,
        closeContactModal,
        openToolsModal,
        closeToolsModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModals(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModals debe usarse dentro de ModalProvider");
  }
  return ctx;
}
