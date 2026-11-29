import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const materialsPath = process.argv[2];
if (!materialsPath || process.env.SUMALABO_BUILD_TARGET === 'production') {
  throw new Error('Provide the extracted materials folder for a local build.');
}

const manifest = JSON.parse(readFileSync('src/data/ai-service-guides/local-figures.json', 'utf8'));
const previewPath = 'local-preview/ai-service-images';
const files = Object.entries(manifest).flatMap(([service, groups]) => {
  const html = readFileSync(join('dist', 'ai', 'services', service, 'index.html'), 'utf8');
  return Object.values(groups).flat().map(({ file }) => {
    const source = resolve(materialsPath, service, file);
    const url = `/${previewPath}/${service}/${file}`;
    if (!html.includes(`src="${url}"`) || !statSync(source).isFile()) {
      throw new Error(`Missing image or preview markup: ${url}`);
    }
    return { source, directory: join('dist', previewPath, service), file };
  });
});

for (const { source, directory, file } of files) {
  mkdirSync(directory, { recursive: true });
  copyFileSync(source, join(directory, file));
}
console.log(`Copied ${files.length} images to the local AI guide preview.`);
