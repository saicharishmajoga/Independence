import fs from 'fs';
import path from 'path';

const forgeBaseUrl = process.env.BUILT_IN_FORGE_API_URL;
const forgeKey = process.env.BUILT_IN_FORGE_API_KEY;

if (!forgeBaseUrl || !forgeKey) {
  console.error("Error: BUILT_IN_FORGE_API_URL or BUILT_IN_FORGE_API_KEY environment variables are not set in this terminal.");
  process.exit(1);
}

const destDir = path.resolve('client', 'public');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const assets = {
  "infyskill-dawn-silk_c0d144c1.jpg": "dawn.jpg",
  "infyskill-qutub-minar_1e560d92.jpg": "qutub.jpg",
  "infyskill-india-gate_291f9750.jpg": "gate.jpg",
  "infyskill-future_3e95c900.jpg": "future.jpg",
  "infyskill-mark-clean_34f84b33.png": "logo.png",
  "indi2_cc5a03ff.mp4": "indi2.mp4"
};

async function downloadFile(key, localName) {
  const localPath = path.join(destDir, localName);
  console.log(`Downloading ${key} -> ${localPath}...`);
  try {
    const apiUrl = `${forgeBaseUrl.replace(/\/$/, '')}/v1/storage/presign/get?path=${encodeURIComponent(key)}`;
    const res = await fetch(apiUrl, {
      headers: { 'Authorization': `Bearer ${forgeKey}` }
    });
    if (!res.ok) throw new Error(`API returned ${res.status}`);
    const { url } = await res.json();
    if (!url) throw new Error("No download URL returned in JSON response");

    const fileRes = await fetch(url);
    if (!fileRes.ok) throw new Error(`Failed to fetch file from storage: ${fileRes.status}`);
    const arrayBuffer = await fileRes.arrayBuffer();
    fs.writeFileSync(localPath, Buffer.from(arrayBuffer));
    console.log(`Successfully downloaded ${localName}`);
  } catch (err) {
    console.error(`Failed to download ${key}:`, err.message);
  }
}

async function run() {
  for (const [key, localName] of Object.entries(assets)) {
    await downloadFile(key, localName);
  }
  console.log("All assets finished processing.");
}

run();
