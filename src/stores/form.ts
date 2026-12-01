import { atom, getDefaultStore } from 'jotai';
import type { Form } from '@/types/form';
import { createInitialForm } from '@/utils/form';

export const formAtom = atom<Form>(createInitialForm());

export const formStepAtom = atom(0);

export const isFormHydratedAtom = atom(false);

export const lastSavedAtAtom = atom<string | null>(null);

export const resetFormAtoms = () => {
  const store = getDefaultStore();
  store.set(formAtom, createInitialForm());
  store.set(formStepAtom, 0);
  store.set(isFormHydratedAtom, false);
  store.set(lastSavedAtAtom, null);
};
