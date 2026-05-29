import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addContact, updateContact } from '../features/contacts/contactsSlice';
import { validateContact } from '../utils/validate';

const EMPTY = { name: '', email: '', phone: '', note: '' };

export default function ContactForm({ editing, onDone }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) setForm({ name: editing.name, email: editing.email || '',
                           phone: editing.phone || '', note: editing.note || '' });
    else setForm(EMPTY);
  }, [editing]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateContact(form);
    if (Object.keys(found).length > 0) { setErrors(found); return; }
    setErrors({});

    if (editing) dispatch(updateContact({ id: editing.id, body: form }));
    else dispatch(addContact(form));

    setForm(EMPTY);
    onDone && onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-success-subtle text-success-emphasis
             border border-sky-200 rounded-xl p-4 space-y-3">
      <h2 className="font-bold text-sky-700 fs-2 px-4">
        {editing ? 'Edit Contact' : 'Add Contact'}
      </h2>
      <div className='mb-2 px-5'>
        <input value={form.name} onChange={update('name')} placeholder="Name"
               className="w-50 border border-sky-300 rounded-lg p-2  px-4 " />
        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
      </div>
      <div className='mb-2 px-5'>
        <input value={form.email} onChange={update('email')} placeholder="Email"
               className="w-50 border border-sky-300 rounded-lg p-2 px-4" />
        {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
      </div>
      <div className='mb-2 px-5'>
        <input value={form.phone} onChange={update('phone')} placeholder="Phone"
               className="w-50 border border-sky-300 rounded-lg p-2 px-4" />
        {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
      </div >

      <div className='mb-2 px-5'>
        <textarea value={form.note} onChange={update('note')} placeholder="Note"
                className="w-50 border border-sky-300 rounded-lg p-2 px-4" />
      </div>
      
      <div className="flex gap-2 px-5">
        <button className="btn btn-success  mx-auto text-white px-3 py-2 rounded-lg ">
          {editing ? 'Update' : 'Save'}
        </button>
        {editing && (
          <button type="button" onClick={onDone} className="text-sky-600 px-3 btn btn-success py-2">Cancel</button>
        )}
      </div>
    </form>
  );
}