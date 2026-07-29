import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
  where,
} from "firebase/firestore";

const TASKS_COLLECTION = "tasks";

// This hook is the single place that talks to Firestore.
// It keeps the component tree simple: components just call
// addTask / editTask / toggleTask / removeTask and read `tasks`.
//
// Pass in the logged-in user's uid so every task is tagged with it,
// and so this user only ever sees their own tasks.
export function useTasks(uid) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!uid) {
      setTasks([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, TASKS_COLLECTION),
      where("userId", "==", uid),
      orderBy("createdAt", "desc")
    );

    // onSnapshot gives real-time updates AND persistence for free —
    // any change (from this tab or another) reflects immediately,
    // and data survives a page refresh because it lives in Firestore.
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setTasks(items);
        setLoading(false);
      },
      (err) => {
        console.error("Firestore read failed:", err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [uid]);

  async function addTask({ title, dueDate = null, priority = "Medium" }) {
    if (!title.trim() || !uid) return;
    await addDoc(collection(db, TASKS_COLLECTION), {
      title: title.trim(),
      completed: false,
      dueDate: dueDate || null,
      priority,
      userId: uid,
      createdAt: serverTimestamp(),
    });
  }

  async function editTask(id, updates) {
    await updateDoc(doc(db, TASKS_COLLECTION, id), updates);
  }

  async function toggleTask(id, completed) {
    await updateDoc(doc(db, TASKS_COLLECTION, id), { completed: !completed });
  }

  async function removeTask(id) {
    await deleteDoc(doc(db, TASKS_COLLECTION, id));
  }

  return { tasks, loading, error, addTask, editTask, toggleTask, removeTask };
}
