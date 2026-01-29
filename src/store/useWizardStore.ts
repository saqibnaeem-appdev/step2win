import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface WizardFormData {
  firstName: string;
  lastName: string;
  dob: string;
  income: string;
  employmentStatus: string;
  notificationPreference: string;
  agreedToTerms: boolean;
}

interface WizardState {
  currentStep: number;
  formData: WizardFormData;
  updateFormData: (data: Partial<WizardFormData>) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  resetWizard: () => void;
  // Hydration state
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

const INITIAL_DATA: WizardFormData = {
  firstName: '',
  lastName: '',
  dob: '',
  income: '',
  employmentStatus: '',
  notificationPreference: '',
  agreedToTerms: false,
};

export const useWizardStore = create<WizardState>()(
  persist(
    set => ({
      currentStep: 0,
      formData: INITIAL_DATA,
      _hasHydrated: false,
      setHasHydrated: state => set({ _hasHydrated: state }),

      updateFormData: data =>
        set(state => ({ formData: { ...state.formData, ...data } })),

      goToNextStep: () =>
        set(state => ({ currentStep: state.currentStep + 1 })),

      goToPreviousStep: () =>
        set(state => ({ currentStep: Math.max(0, state.currentStep - 1) })),

      resetWizard: () => set({ currentStep: 0, formData: INITIAL_DATA }),
    }),
    {
      name: 'wizard-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => state => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
