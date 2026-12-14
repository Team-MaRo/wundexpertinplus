import {defineConfig} from 'cf/config';

export default defineConfig({
  worker: {
    name: 'wundexpertinplus',
    compatibilityDate: '2025-04-04',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './workers/app.ts',
    observability: {
      enabled: true,
    },
  },
});
