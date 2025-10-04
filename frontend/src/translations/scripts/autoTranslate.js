import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import translate from "google-translate-api-x";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseLang = "en";
const targetLangs = ["hi", "fr", "es"];
const baseFilePath = path.join(__dirname, "../src/translations", baseLang, "translation.json");

async function translateJSON() {
  const baseData = JSON.parse(fs.readFileSync(baseFilePath, "utf8"));

  for (const lang of targetLangs) {
    const translatedData = {};

    for (const [key, value] of Object.entries(baseData)) {
      try {
        const res = await translate(value, { from: baseLang, to: lang });
        translatedData[key] = res.text;
        console.log(`✅ [${lang}] ${key} → ${res.text}`);
      } catch (err) {
        console.error(`❌ Failed: ${key} (${lang})`, err.message);
      }
    }

    const targetDir = path.join(__dirname, "../src/translations", lang);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(
      path.join(targetDir, "translation.json"),
      JSON.stringify(translatedData, null, 2),
      "utf8"
    );
  }

  console.log("\n🌍 Translation completed!");
}

translateJSON();
