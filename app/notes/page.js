"use client";

import { useEffect, useState } from "react";

export default function NotesPage() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("notes:v1");
      if (raw) setNotes(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("notes:v1", JSON.stringify(notes));
    } catch (e) {
      // ignore
    }
  }, [notes]);

  function saveNote() {
    if (!text.trim()) return;
    const newNote = { id: Date.now(), text: text.trim(), createdAt: new Date().toISOString() };
    setNotes((s) => [newNote, ...s]);
    setText("");
  }

  function removeNote(id) {
    setNotes((s) => s.filter((n) => n.id !== id));
  }

  return (
    <div className="flex flex-col items-center min-h-screen py-8 bg-gray-100">
      <div className="w-full max-w-3xl px-4">
        <h1 className="text-4xl font-serif mb-2">Notes</h1>
        <p className="text-sm text-gray-600 mb-4">Write what you think about Strawhats...</p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-40 p-4 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Write your notes here..."
        />

        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={saveNote}
            className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Save Note
          </button>
          <button
            onClick={() => setText("")}
            className="rounded border px-3 py-2 text-gray-700 hover:bg-gray-50"
          >
            Clear
          </button>
        </div>

        <section className="mt-8">
          <h2 className="text-2xl font-medium mb-4">Saved Notes</h2>
          {notes.length === 0 ? (
            <div className="text-gray-500">No notes yet — write something and click Save Note.</div>
          ) : (
            <ul className="space-y-4">
              {notes.map((note) => (
                <li key={note.id} className="rounded border bg-white p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="whitespace-pre-wrap text-gray-900">{note.text}</div>
                    <div className="shrink-0 text-right">
                      <div className="text-xs text-gray-500">
                        {new Date(note.createdAt).toLocaleString()}
                      </div>
                      <button
                        onClick={() => removeNote(note.id)}
                        className="mt-2 text-sm text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
