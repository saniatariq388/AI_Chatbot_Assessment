type ChatInputProps = {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  handleSend: () => void;
  loading: boolean;
};

export default function ChatInput({
  input,
  setInput,
  handleSend,
  loading,
}: ChatInputProps) {
  return (
    <div className="flex items-center gap-3 border-t bg-white p-4">
      <input
        type="text"
        placeholder="Ask me anything..."
        value={input}
        autoFocus
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !loading) {
            handleSend();
          }
        }}
        disabled={loading}
        className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
      />

      <button
        onClick={handleSend}
        disabled={loading || !input.trim()}
        className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}