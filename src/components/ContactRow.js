import { useDispatch } from 'react-redux';
import { deleteContact } from '../features/contacts/contactsSlice';

export default function ContactRow({ contact, onEdit }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm('Delete this contact?')) {
      dispatch(deleteContact(contact.id));
    }
  };

  return (
    <tr className="border-t">
      <td className="p-3">{contact.name}</td>
      <td className="p-3">{contact.email}</td>
      <td className="p-3">{contact.phone}</td>
      <td className="p-3 text-center space-x-2 d-grid gap-2 d-md-flex ">
        <button onClick={() => onEdit(contact)} className="text-sky-600 text-sm btn btn-success ">Edit</button>
        <button onClick={handleDelete} className="text-red-500 text-sm btn btn-success  mx-auto">Delete</button>
      </td>
    </tr>
  );
}