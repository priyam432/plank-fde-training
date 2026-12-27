import ChatInput from "./components/ChatInput";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-12">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">WorkBot</h1>
        <p className="mt-2 text-lg text-zinc-500">Enterprise AI Assistant</p>
      </header>
      <ChatInput />
    </main>
  );
}
