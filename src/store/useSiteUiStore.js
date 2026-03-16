import { create } from 'zustand'

export const fontScaleMap = {
  small: '14px',
  normal: '16px',
  large: '18px',
}

export const useSiteUiStore = create((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  activeDropdown: null,
  fontScale: 'normal',
  language: 'eng',
  searchValue: '',
  setSearchValue: (searchValue) => set({ searchValue }),
  toggleMobileMenu: () =>
    set((state) => ({
      isMobileMenuOpen: !state.isMobileMenuOpen,
      activeDropdown: state.isMobileMenuOpen ? state.activeDropdown : null,
    })),
  setMobileMenuOpen: (isMobileMenuOpen) => set({ isMobileMenuOpen }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
  setActiveDropdown: (activeDropdown) => set({ activeDropdown }),
  setFontScale: (fontScale) => set({ fontScale }),
  setLanguage: (language) => set({ language }),
  closeNavigation: () =>
    set({
      isMobileMenuOpen: false,
      isSearchOpen: false,
      activeDropdown: null,
      searchValue: '',
    }),
}))