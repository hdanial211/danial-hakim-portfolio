import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Rewrites `lucide-react` barrel imports to direct icon paths so Vite/Rollup only
 * reads icons actually used by this project (avoids hydrating 1,500+ unused icon stubs on iCloud Drive).
 */
function lucideDirectImports(): Plugin {
  const iconMap = new Map<string, string>();
  const barrelPath = path.resolve(__dirname, 'node_modules/lucide-react/dist/esm/lucide-react.js');

  if (fs.existsSync(barrelPath)) {
    const content = fs.readFileSync(barrelPath, 'utf8');
    for (const line of content.split('\n')) {
      const match = line.match(/^export\s+\{([^}]+)\}\s+from\s+'(\.\/icons\/[^']+)';/);
      if (!match) continue;
      const target = `lucide-react/dist/esm/${match[2].slice(2)}`;
      for (const spec of match[1].split(',')) {
        const asMatch = spec.match(/default\s+as\s+(\w+)/);
        if (asMatch) iconMap.set(asMatch[1], target);
      }
    }
  }

  return {
    name: 'lucide-direct-imports',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('/src/') || !code.includes("'lucide-react'")) return null;
      return code.replace(/import\s+\{([^}]+)\}\s+from\s+'lucide-react';?/g, (_full, specifiers: string) =>
        specifiers
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .map((spec) => {
            const [orig, alias] = spec.split(/\s+as\s+/).map((x) => x.trim());
            const target = iconMap.get(orig);
            return target ? `import ${alias || orig} from '${target}';` : `import { ${spec} } from 'lucide-react';`;
          })
          .join('\n')
      );
    },
  };
}

export default defineConfig({
  plugins: [lucideDirectImports(), react()],
  base: '/',
});
