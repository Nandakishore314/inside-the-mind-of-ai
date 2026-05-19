import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sequencesDir = path.join(__dirname, 'public', 'sequences');

async function processDirectory(dir) {
    let filesToProcess = [];

    function collectFiles(currentDir) {
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
                collectFiles(fullPath);
            } else if (entry.isFile() && fullPath.endsWith('.png')) {
                filesToProcess.push(fullPath);
            }
        }
    }

    collectFiles(dir);

    const chunkSize = 20; // 20 files at a time to not overload memory
    for (let i = 0; i < filesToProcess.length; i += chunkSize) {
        const chunk = filesToProcess.slice(i, i + chunkSize);
        await Promise.all(chunk.map(async (fullPath) => {
            const webpPath = fullPath.replace('.png', '.webp');
            try {
                await sharp(fullPath)
                    .webp({ quality: 50 })
                    .toFile(webpPath);
                
                fs.unlinkSync(fullPath);
            } catch (err) {
                console.error(`Error processing ${fullPath}:`, err);
            }
        }));
        console.log(`Processed ${Math.min(i + chunkSize, filesToProcess.length)} / ${filesToProcess.length}`);
    }
}

processDirectory(sequencesDir).then(() => {
    console.log("All done!");
});
