import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ContactStatus = 'lead' | 'client' | 'archived';

export type Contact = {
  id: string;
  name: string;
  company: string;
  email: string;
  status: ContactStatus;
  lastContactedAt: string;
};

type ContactsState = {
  items: Contact[];
};

const initialState: ContactsState = {
  items: [
    {
      id: '1',
      name: 'Dani Krell',
      company: 'Krell Brokers',
      email: 'dani@krell.com',
      status: 'client',
      lastContactedAt: '2026-07-01',
    },
    {
      id: '2',
      name: 'Andy Ramos',
      company: 'AR Finance',
      email: 'andy@finance.com',
      status: 'lead',
      lastContactedAt: '2026-06-25',
    },
    {
      id: '3',
      name: 'Alejo Martin',
      company: 'BioLab',
      email: 'alejo@biolab.com',
      status: 'lead',
      lastContactedAt: '2026-06-10',
    },
  ],
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      state.items.push(action.payload);
    },

    updateContact: (state, action: PayloadAction<Contact>) => {
      const index = state.items.findIndex(
        (contact) => contact.id === action.payload.id,
      );

      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },

    deleteContact: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (contact) => contact.id !== action.payload,
      );
    },

    changeContactStatus: (
      state,
      action: PayloadAction<{ id: string; status: ContactStatus }>,
    ) => {
      const contact = state.items.find(
        (contact) => contact.id === action.payload.id,
      );

      if (contact) {
        contact.status = action.payload.status;
      }
    },
  },
});

export const {
  addContact,
  updateContact,
  deleteContact,
  changeContactStatus,
} = contactsSlice.actions;

export default contactsSlice.reducer;