import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return { status: 'ok', env: process.env.NODE_ENV };
  }

  @Get('secret')
  secret() {
    return { message: process.env.SECRET_MESSAGE };
  }
}
