import { Module } from '@nestjs/common'
import { ORPCError, ORPCModule } from '@orpc/nest'
import { experimental_RethrowHandlerPlugin as RethrowHandlerPlugin } from '@orpc/server/plugins'

/**
 * Global oRPC configuration.
 *
 * Context is intentionally empty for Iteration 1.
 * When auth is added, inject the REQUEST token here to build a typed context
 * (see Carter's `orpc.config.ts` for the pattern).
 */
@Module({
  imports: [
    ORPCModule.forRoot({
      context: {},
      plugins: [
        new RethrowHandlerPlugin({
          // Let ORPCErrors bubble up naturally; wrap everything else
          filter: (error) => !(error instanceof ORPCError),
        }),
      ],
    }),
  ],
})
export class OrpcConfigModule {}
