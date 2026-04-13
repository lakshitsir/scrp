import fetch from "node-fetch";
import { getAllConfigs } from "../utils/scraper.js";

const TOKEN = process.env.BOT_TOKEN;
const API = `https://api.telegram.org/bot${TOKEN}`;

let USERS = new Set();

async function send(chatId, text) {
  try {
    await fetch(`${API}/sendMessage`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true
      })
    });
  } catch {}
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.send("OK");

  const msg = req.body.message;
  if (!msg) return res.send("OK");

  const chatId = msg.chat.id;
  const text = msg.text;

  if (text === "/start") {
    USERS.add(chatId);

    await send(chatId, "🚀 Lakshit Config Engine Started\nAuto configs incoming...");

    // instant drop
    const configs = await getAllConfigs();
    await send(chatId, configs.join("\n\n"));
  }

  return res.send("OK");
}
