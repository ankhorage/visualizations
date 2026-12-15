import { createKnipConfig } from '@ankhorage/devtools/knip';

export default createKnipConfig({
  entry: [
    'src/index.ts',
    'src/react-native/index.ts',
    'src/web/index.ts',
    'eslint.config.mjs',
    '.prettierrc.js',
    'paradox.config.json',
  ],
});
