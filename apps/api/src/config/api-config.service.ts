import { Injectable } from '@nestjs/common';
import { type ApiEnv, parseApiEnv } from '@railways/config';

@Injectable()
export class ApiConfigService {
  public readonly env: ApiEnv;

  public constructor(rawEnv: Record<string, string | undefined> = process.env) {
    this.env = parseApiEnv(rawEnv);
  }
}
