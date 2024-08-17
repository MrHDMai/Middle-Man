import { create } from 'zustand'

interface Store {
    user: any;
    saveProfile: (userData: any) => void
}

export const useUserStore = create<Store>((set) => ({
    user: {},
    saveProfile: (userData: any) => set({ user: userData })
}))