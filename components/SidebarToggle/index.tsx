"use client";

import { useState } from "react";

interface SidebarToggleProps {
  children: React.ReactNode;
  onToggle: (isOpen: boolean) => void;
  onClose: () => void;
}

export default function SidebarToggle({ children, onToggle, onClose }: SidebarToggleProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleToggle = () => {
    const newState = !isSidebarOpen;
    setIsSidebarOpen(newState);
    onToggle(newState);
  };

  const handleClose = () => {
    if (isSidebarOpen) {
      setIsSidebarOpen(false);
      onClose();
    }
  };

  return (
    <div onClick={handleToggle} onMouseLeave={handleClose}>
      {children}
    </div>
  );
}