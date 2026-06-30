
// -----------------------------------backend url
const API_URL = "http://127.0.0.1:8000";


// -----------------------------------send message to backend
export async function sendMessage(message: string) {
  try {
    const response = await fetch(`${API_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error("Failed to get response from server.");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);

    return {
      reply: "Something went wrong. Please try again.",
    };
  }
}