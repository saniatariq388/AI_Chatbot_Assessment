import ReactMarkdown from "react-markdown";

type MessageProps = {
  role: "user" | "assistant";
  text: string;
};

export default function Message({ role, text }: MessageProps) {
  const isUser = role === "user";

  return (
    <div className={`mb-4 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-md ${
          isUser
            ? "bg-blue-600 text-white"
            : "border bg-white text-gray-800"
        }`}
      >
        <div className="prose prose-sm max-w-none">
          <ReactMarkdown>{text}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}