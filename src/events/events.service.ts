import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EvnetsDto, UpdateEventDto } from './DTO/events.dto.js';
import { Event } from './schemas/events.schema.js';

@Injectable()

export class EventsService {

     constructor(@InjectModel(Event.name)  private eventService:Model<Event> 
     )
     { }

     async createEvent(data:EvnetsDto)
     {  
        return  await  this.eventService.create(data)
     }
     
    //  async createTicket(data:TicketDto)
    //   {
    //      return await this.ticketService.create(data)
    //   }

      async getEvents()
      {
           const events =  await  this.eventService.find();
           return events;    
      }
      async getEventsById(id:string)
      {
        console.log(id);
           return await  this.eventService.findById(id)
      }

       getPagination(limit:number ,  page:number)
       {

        const skip = (page -1) * limit 
        
        console.log(skip);
        
        return  this.eventService.aggregate([
            {
                $skip:skip},{$limit:limit}
        ])
       }

       async UpdateEvent(id:string, data:UpdateEventDto)
       {
        console.log(data);
          return await  this.eventService.findByIdAndUpdate( id, data, {new:true, runValidators:true})

       }

}