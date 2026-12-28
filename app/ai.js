// Asks our own server for an AI reply. Gives "" if anything goes wrong, so we can use a written line instead.
export async function askAI(role, text, lang, screen, lines) {
  try {
    const response = await fetch("/api/talk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, text: text.slice(0, 200), lang, screen, lines }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return "";
    return (await response.json()).reply || "";
  } catch {
    return "";
  }
}
