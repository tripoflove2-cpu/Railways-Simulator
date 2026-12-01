import 'dotenv/config';
import { SimulationWorkerRunner } from './worker-runner';

async function bootstrap(): Promise<void> {
  const runner = new SimulationWorkerRunner(process.env);
  await runner.start();

  const shutdown = (signal: string): void => {
    void runner
      .stop(signal)
      .then(() => {
        process.exit(0);
      })
      .catch((error: unknown) => {
        console.error('Worker shutdown error:', error);
        process.exit(1);
      });
  };

  process.on('SIGINT', () => {
    shutdown('SIGINT');
  });
  process.on('SIGTERM', () => {
    shutdown('SIGTERM');
  });
}

if (require.main === module) {
  bootstrap().catch((error: unknown) => {
    console.error('Failed to start simulation worker:', error);
    process.exit(1);
  });
}
