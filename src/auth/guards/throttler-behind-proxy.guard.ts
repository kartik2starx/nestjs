import { Injectable, Logger } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class ThrottlerBehindProxyGuard extends ThrottlerGuard {
  private readonly logger = new Logger(ThrottlerBehindProxyGuard.name);

  // 1️⃣ How requests are identified (IP / user / email)
  protected async getTracker(req: any): Promise<string> {
    if (req.user?.id) {
      return `user-${req.user.id}`;
    }

    if (req.body?.email) {
      return `email-${req.body.email}`;
    }

    return req.ips?.length ? req.ips[0] : req.ip;
  }

  // 2️⃣ What happens when request is throttled
  protected async handleRequest(requestProps: any): Promise<boolean> {
    try {
      return await super.handleRequest(requestProps);
    } catch (err) {
      const req = requestProps.context.switchToHttp().getRequest();

     const ip =
  req.ips?.length
    ? req.ips[0]
    : req.ip?.replace('::ffff:', '');


      this.logger.warn(
        `THROTTLED ❌ IP=${ip}, ` +
        `Route=${req.method} ${req.originalUrl}, ` +
        `User=${req.user?.id ?? req.body?.email ?? 'guest'}`
      );

      throw err; // IMPORTANT: rethrow so 429 is returned
    }
  }
}
