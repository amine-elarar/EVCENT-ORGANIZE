import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TicketCategory } from './schemas/ticket.schema.js';
import { EvnetsDto } from './DTO/events.dto.js';
import { Event } from './schemas/events.schema.js';
import { TicketDto } from './DTO/ticket.dto.js';

@Injectable()

export class EventsService {

     constructor(@InjectModel(Event.name)  private eventService:Model<Event> 
     , @InjectModel(TicketCategory.name) private ticketService:Model<TicketCategory>)
     { }

     async createEvent(data:EvnetsDto)
     {  
        return  await  this.eventService.create(data)
     }
     
     async createTicket(data:TicketDto)
      {
         return await this.ticketService.create(data)
      }

      async getEvents()
      {
           return await  this.eventService.find()
      }
      async getEventsById(id:string)
      {
        console.log(id);
           return await  this.eventService.findById(id)
      }

}