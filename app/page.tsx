'use client';
import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

type ContactStatus = 'lead' | 'client' | 'archived';

type Contact = {
  id: string;
  name: string;
  company: string;
  email: string;
  status: ContactStatus;
  lastContactedAt: string; // ISO date
};

const INITIAL_CONTACTS: Contact[] = [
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
];

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ContactStatus>(
    'all',
  );
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [editingContactId, setEditingContactId] = useState<string | null>(null);
  const [newContact, setNewContact] = useState<Contact>({
    id: uuidv4(),
    name: '',
    company: '',
    email: '',
    status: 'client',
    lastContactedAt: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setNewContact({
      ...newContact,
      [name]: value,
    });
  }
  console.log(newContact);

  function handleSubmit(e) {
    e.preventDefault();
    const existingContact = contacts.some((c) => c.id === newContact.id);

    if (existingContact) {
      setContacts((contacts) =>
        contacts.map((contact) =>
          contact.id === newContact.id ? newContact : contact,
        ),
      );
    } else {
      setContacts((contacts) => [...contacts, newContact]);
    }

    setNewContact({
      id: uuidv4(),
      name: '',
      company: '',
      email: '',
      status: 'client',
      lastContactedAt: '',
    });
  }

  function handleDelete(id: string) {
    setContacts(contacts.filter((c) => c.id !== id));
  }

  function editContact(id: string) {
    const contactToEdit = contacts.find((contact) => contact.id === id);
    if (contactToEdit) setNewContact({ ...contactToEdit });
  }

  function changeStatus(id: string, status: ContactStatus) {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === id ? { ...contact, status } : contact,
      ),
    );
  }

  const filteredContacts = contacts
    .filter((contact) => {
      const matchingContact = contact.name
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchingStatus =
        statusFilter === 'all' || contact.status === statusFilter;

      return matchingContact && matchingStatus;
    })
    .sort((a, b) => {
      if (sortDirection === 'asc') {
        return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
      }

      return b.name.toLowerCase().localeCompare(a.name.toLowerCase());
    });

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name: </label>
            <input
              type="text"
              name="name"
              value={newContact.name}
              onChange={handleChange}
            />
            <label htmlFor="company">Company: </label>
            <input
              type="text"
              name="company"
              value={newContact.company}
              onChange={handleChange}
            />
            <label htmlFor="email">Email: </label>
            <input
              type="text"
              name="email"
              value={newContact.email}
              onChange={handleChange}
            />
            <label htmlFor="status">Status: </label>
            <select
              name="status"
              value={newContact.status}
              onChange={handleChange}
            >
              <option value="lead">Lead</option>
              <option value="client">Client</option>
              <option value="archived">Archived</option>
            </select>
            <label htmlFor="lastContactedAt">Last Contacted At: </label>
            <input
              type="text"
              name="lastContactedAt"
              value={newContact.lastContactedAt}
              onChange={handleChange}
            />
            <button type="submit">Submit</button>
          </form>
        </div>
        <div>
          <div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name"
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | ContactStatus)
              }
            >
              <option value="all">All</option>
              <option value="lead">Lead</option>
              <option value="client">Client</option>
              <option value="archived">Archived</option>
            </select>
            <select
              value={sortDirection}
              onChange={(e) =>
                setSortDirection(e.target.value as 'asc' | 'desc')
              }
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
        <div>
          <ul>
            {filteredContacts.map((contact) => (
              <li key={contact.id}>
                Name: {contact.name} - Company: {contact.company} - Email:{' '}
                {contact.email} - Status: {contact.status} - Last Contacted:{' '}
                {contact.lastContactedAt} -{' '}
                <button onClick={() => editContact(contact.id)}>
                  Edit Contact
                </button>
                <button onClick={() => handleDelete(contact.id)}>
                  Delete Contact
                </button>
                <select
                  value={contact.status}
                  onChange={(e) =>
                    changeStatus(contact.id, e.target.value as ContactStatus)
                  }
                >
                  <option value="lead">Lead</option>
                  <option value="client">Client</option>
                  <option value="archived">Archived</option>
                </select>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
