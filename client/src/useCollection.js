import { useCallback, useEffect, useState } from 'react';
import { createItem, deleteItem, listItems, updateItem } from './api/api.js';

// Loads one collection from the API and keeps it in state, with helpers that
// update the list after each create/update/delete so the page re-renders.
export default function useCollection(resource, { enabled = true } = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setItems(await listItems(resource));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [resource]);

  useEffect(() => {
    if (enabled) reload();
  }, [enabled, reload]);

  async function create(item) {
    const saved = await createItem(resource, item);
    setItems((current) => [...current, saved]);
  }

  async function update(id, changes) {
    const saved = await updateItem(resource, id, changes);
    setItems((current) => current.map((item) => (item._id === id ? saved : item)));
  }

  async function remove(id) {
    await deleteItem(resource, id);
    setItems((current) => current.filter((item) => item._id !== id));
  }

  return { items, loading, error, reload, create, update, remove };
}
