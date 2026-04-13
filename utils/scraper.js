import fetch from "node-fetch";

const SOURCES = [
  "https://raw.githubusercontent.com/barry-far/V2ray-Configs/main/All_Configs_Sub.txt",
  "https://raw.githubusercontent.com/mahdibland/V2RayAggregator/master/sub/sub_merge.txt",
  "https://raw.githubusercontent.com/soroushmirzaei/telegram-configs-collector/main/all.txt",
  "https://raw.githubusercontent.com/Pawdroid/Free-servers/main/sub",
  "https://raw.githubusercontent.com/aiboboxx/v2rayfree/main/v2"
];

const VALID_PORTS = [":80", ":443", ":8443"];

export async function getAllConfigs() {
  let all = [];

  for (const url of SOURCES) {
    try {
      const res = await fetch(url);
      const text = await res.text();

      const lines = text.split("\n").filter(line =>
        line.startsWith("vless://") ||
        line.startsWith("vmess://") ||
        line.startsWith("trojan://")
      );

      all.push(...lines);
    } catch {}
  }

  // filter ports
  let filtered = all.filter(c =>
    VALID_PORTS.some(p => c.includes(p))
  );

  // rename
  filtered = filtered.map(c => {
    if (c.includes("#")) {
      return c.replace(/#.*/, "#Lakshit-vless");
    } else {
      return c + "#Lakshit-vless";
    }
  });

  // remove duplicates
  const unique = [...new Set(filtered)];

  return unique.sort(() => Math.random() - 0.5).slice(0, 50);
}
