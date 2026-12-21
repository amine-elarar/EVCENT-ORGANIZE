import { Module } from '@nestjs/common';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { MongooseModule, Schema } from '@nestjs/mongoose';
import { EventSchema } from './schemas/events.schema.js';
import { TicketCategory, ticketSchema } from './schemas/ticket.schema.js';

@Module({

  imports:[MongooseModule.forFeature([{ name: Event.name, schema: EventSchema }, {name:TicketCategory.name, schema:ticketSchema}])],
  controllers: [EventsController],
  providers: [EventsService]
})
export class EventsModule {}
