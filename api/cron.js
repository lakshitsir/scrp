import fetch from "node-fetch";
import { getAllConfigs } from "../utils/scraper.js";

const TOKEN = process.env.BOT_TOKEN;
const API = `https://api.telegram.org/bot${TOKEN}`;

let USERS = [];

async function send(chatId, text) {
  try {
    await fetch(`${API}/sendMessage`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ chat_id: chatId, text })
    });
  } catch {}
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

export default async function handler(req, res) {
  const configs = await getAllConfigs();

  for (const user of USERS) {
    for (let i = 0; i < configs.length; i += 4) {

      const batch = configs.slice(i, i + 4).join("\n\n");

      await send(user, `⚡ Lakshit Auto Drop\n\n${batch}`);

      await sleep(1200); // safe delay
    }
  }

  res.send("done");
}
