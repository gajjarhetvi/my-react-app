import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContacts } from '../features/contacts/contactsSlice';
import { selectContactsError } from '../features/contacts/selectors';
import ContactForm from '../components/ContactForm';
import ContactTable from '../components/ContactTable';

export default function Dashboard() {
  const dispatch = useDispatch();
  const error = useSelector(selectContactsError);
  const [editing, setEditing] = useState(null);

  useEffect(() => { dispatch(fetchContacts()); }, [dispatch]);

  return (
    <div className='bg-success-subtle text-success-emphasis '>
      <h1 className="text-2xl font-bold text-sky-700 mb-4 text-center pt-4">
        My Guest Book
      </h1>
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      <ContactForm editing={editing} onDone={() => setEditing(null)} />
      <ContactTable onEdit={setEditing} />
    </div>
  );
}