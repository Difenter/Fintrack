import { Module } from '@nestjs/common'

import { AccountsApplicationModule } from '../../application/accounts/accounts.module.js'
import { AccountsController } from './accounts.controller.js'

@Module({
  imports: [AccountsApplicationModule],
  controllers: [AccountsController],
})
export class AccountsRouterModule {}
