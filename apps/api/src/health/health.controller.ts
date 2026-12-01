import { Controller, Get, HttpStatus, Inject, Res } from '@nestjs/common';
import type { HealthResponse, ReadinessResponse } from '@railways/contracts';
import type { Response } from 'express';
import { HealthService } from './health.service';

@Controller()
export class HealthController {
  public constructor(@Inject(HealthService) private readonly healthService: HealthService) {}

  @Get('health')
  public getHealth(): HealthResponse {
    return this.healthService.getHealth();
  }

  @Get('ready')
  public async getReadiness(@Res({ passthrough: true }) res: Response): Promise<ReadinessResponse> {
    const readiness = await this.healthService.getReadiness();
    res.status(readiness.status === 'ok' ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE);
    return readiness;
  }
}
