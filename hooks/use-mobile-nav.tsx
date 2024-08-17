import { create } from "zustand";

interface useMobileNavInterface {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

export const useMobileNav = create<useMobileNavInterface>((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}))