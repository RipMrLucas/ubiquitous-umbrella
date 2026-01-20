const sendButton = document.getElementById("send");
const messageInput = document.getElementById("message");
const replyBox = document.getElementById("reply");
const statusLine = document.getElementById("status");
const tokenInput = document.getElementById("token");
const themeToggle = document.getElementById("themeToggle");

const applyTheme = (theme) => {
  document.body.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem("theme", theme);
};

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark");
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.body.dataset.theme === "dark" ? "dark" : "light";
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

const setStatus = (text, type = "") => {
  statusLine.textContent = text;
  statusLine.className = type ? `status ${type}` : "status";
};

sendButton.addEventListener("click", async () => {
  const token = tokenInput.value.trim();
  const message = messageInput.value.trim();

  if (!token) {
    setStatus("Enter your owner access token.", "warn");
    return;
  }

  if (!message) {
    setStatus("Write a message to send.", "warn");
    return;
  }

  replyBox.textContent = "Thinking...";
  setStatus("Sending request...", "info");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      replyBox.textContent = "";
      setStatus(data?.error || "Request failed.", "error");
      return;
    }

    replyBox.textContent = data.reply || "(No response returned.)";
    setStatus("Reply received.", "success");
  } catch (error) {
    replyBox.textContent = "";
    setStatus("Network error. Please try again.", "error");
  }
});
