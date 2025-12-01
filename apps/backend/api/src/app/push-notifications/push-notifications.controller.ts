import { Controller, Post, Body, Delete, UseGuards, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PushSubscription } from './entities/push-subscription.entity';

import { CurrentUser } from '@virteex/shared/util-auth';
import { User } from '../users/entities/user.entity/user.entity';
import { JwtAuthGuard } from '@virteex/shared/util-auth';


@Controller('push')
@UseGuards(JwtAuthGuard)
export class PushNotificationsController {
  constructor(
    @InjectRepository(PushSubscription)
    private readonly pushSubscriptionRepository: Repository<PushSubscription>,
  ) {}

  @Post('subscribe')
  async subscribe(
    @Body() subscriptionDto: { endpoint: string; p256dh: string; auth: string },
    @CurrentUser() user: User,
  ) {
    const subscription = this.pushSubscriptionRepository.create({
      ...subscriptionDto,
      userId: user.id,
    });
    await this.pushSubscriptionRepository.save(subscription);
    return { success: true };
  }

  @Delete('unsubscribe')
  async unsubscribe(
    @Body() body: { endpoint: string },
    @CurrentUser() user: User,
    ) {
    await this.pushSubscriptionRepository.delete({ endpoint: body.endpoint, userId: user.id });
    return { success: true };
  }
}
