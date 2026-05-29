import { useSelector } from 'react-redux';
import { selectContacts, selectContactsStatus } from '../features/contacts/selectors';
import ContactRow from './ContactRow';

export default function ContactTable({ onEdit }) {
  const contacts = useSelector(selectContacts);
  const status = useSelector(selectContactsStatus);

  if (status === 'loading') return <p className="text-sky-500 py-4">Loading... </p>;
  if (contacts.length === 0) return <p className="text-sky-400 py-4">No contacts yet</p>;

  return (
    <table className="w-full bg-body-secondary rounded-xl overflow-hidden shadow mt-4 ">
      <thead className="bg-sky-100 text-sky-700 ">
        <tr>
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Email</th>
          <th className="p-3 text-left">Phone</th>
          <th className="p-3">Action</th>
        </tr>
      </thead>
      <tbody>
        {contacts.map((c) => (
          <ContactRow key={c.id} contact={c} onEdit={onEdit} />
        ))}
      </tbody>
    </table>
  );
}