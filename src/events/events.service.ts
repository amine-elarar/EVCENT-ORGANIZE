import { Injectable, NotFoundException } from '@nestjs/common';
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
            { $skip:skip},{$limit:limit}
        ])
       }

       async UpdateEvent(id:string, data:UpdateEventDto)
       {

          const event =  await this.eventService.findById(id)
          if(!event)  throw new NotFoundException("event not found") 


        console.log(data);
          return await  this.eventService.findByIdAndUpdate( id, data, {new:true, runValidators:true})

       }

        async  DeleteEvent(id:string)
        {
             const  event = await this.eventService.findById(id);
             if(!event)  throw new NotFoundException("event not found") 

            return await this.eventService.findByIdAndDelete(id);
        }

        async FilterBycategory(category:string)
        {
            const  eventCategory  =  await  this.eventService.find({category:category});

            if (eventCategory.length === 0) {
                return  {  message :"no events found"};
            
            }
            return    eventCategory
        }

        async Search(word:string)
        {
            const events = await  this.eventService.find({ title:{  $regex:word, $options:'i'}
            })
            console.log(events);
            return events;
            
        }

}