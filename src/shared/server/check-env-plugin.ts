// A Nitro plugin (registered in vite.config.ts): runs once when the server starts, before any request.
// A bad runtime value stops the server with one clear line instead of failing later. Relative imports: Nitro bundles this file itself.
import { definePlugin } from 'nitro';
import { checkServerEnv } from './env.server.ts';

export default definePlugin(() => {
  const problems = checkServerEnv();
  if (problems.length > 0) {
    console.error(
      `Server not started: invalid environment (see .env.example):\n- ${problems.join('\n- ')}`,
    );
    process.exit(1);
  }
});
