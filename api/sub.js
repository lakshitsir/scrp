import { getAllConfigs } from "../utils/scraper.js";

export default async function handler(req, res) {
  const configs = await getAllConfigs();

  res.setHeader("Content-Type", "text/plain");
  res.send(configs.join("\n"));
}
