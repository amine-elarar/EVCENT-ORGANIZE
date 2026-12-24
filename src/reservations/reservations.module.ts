import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Reservation, ReservationSchema } from './schema/reserv.schema.js';
import { ReservationsController } from './reservations.controller.js';
import { ReservationsService } from './reservations.service.js';
import { EventsService } from '../events/events.service.js';
import { EventsModule } from '../events/events.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Reservation.name, schema: ReservationSchema }
    ]),
    EventsModule
  ],
  providers: [ReservationsService ],
  controllers: [ReservationsController]
})
export class ReservationsModule {}
