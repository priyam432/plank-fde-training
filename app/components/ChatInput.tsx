"use client"; // Runs in the browser, because it uses state and event handlers.

import { useState, type SubmitEvent } from "react";

export default function ChatInput() {
  // What is currently typed in the box.
  const [text, setText] = useState("");
  // Messages sent so far. They are lost when the page is refreshed.
  const [messages, setMessages] = useState<string[]>([]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // Stop the browser from reloading the page.
    const message = text.trim();
    if (!message) return;
    setMessages([...messages, message]);
    setText("");
  }

  return (
    <section className="mt-10 flex flex-1 flex-col">
      <ul aria-live="polite" className="flex flex-1 flex-col items-end gap-2">
        {messages.map((message, index) => (
          <li
            key={index}
            className="max-w-[80%] break-words rounded-2xl bg-blue-600 px-4 py-2 text-white"
          >
            {message}
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type a message..."
          aria-label="Message"
          className="min-w-0 flex-1 rounded-full border border-zinc-300 bg-transparent px-4 py-2 dark:border-zinc-700"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="rounded-full bg-blue-600 px-5 py-2 font-medium text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
}
