import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api/client';

export const fetchContacts = createAsyncThunk('contacts/fetch', async () =>
  await api.getContacts()
);

export const addContact = createAsyncThunk('contacts/add', async (body) => {
  await api.addContact(body);
  return await api.getContacts();   // re-fetch the fresh list / ताज़ा list दोबारा लाएँ
});

export const updateContact = createAsyncThunk('contacts/update', async ({ id, body }) => {
  await api.updateContact(id, body);
  return await api.getContacts();
});

export const deleteContact = createAsyncThunk('contacts/delete', async (id) => {
  await api.deleteContact(id);
  return await api.getContacts();
});

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchContacts.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message; })
      .addMatcher(
        (action) => action.type.startsWith('contacts/') && action.type.endsWith('/fulfilled'),
        (s, a) => { s.status = 'succeeded'; s.items = a.payload; }
      );
  },
});

export default contactsSlice.reducer;