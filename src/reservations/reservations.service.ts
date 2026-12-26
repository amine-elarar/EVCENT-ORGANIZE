import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Reservation } from './schema/reserv.schema.js';
import mongoose, { Model } from 'mongoose';
import { ReservationDto } from './DTO/reserv.dto.js';
import { EventsService } from '../events/events.service.js';

import * as QRCode from  'qrcode';

@Injectable()
export class ReservationsService {


    constructor(@InjectModel(Reservation.name) private readonly reservModel:Model<Reservation>,  private eventService:EventsService)
    {}
    
    async createReserv(data:ReservationDto)
    { 
        const  events = await this.eventService.getEventsById(data.eventID);
         if (!events)
             throw new NotFoundException("not found ");
        
         const ticketCategory = events.ticketCategories.find(ticket => ticket._id.toString() === data.ticketCatigoryId)
         if (!ticketCategory)
             throw new NotFoundException("not found ");

         if (ticketCategory.quantity  < data.quantity){
             throw  new BadRequestException(" not available")
         }
        // console.log(data.quantity);
        // console.log(ticketCategory.quantity);

        const   totalPrice =   data.quantity *  ticketCategory.price; 
        ticketCategory.quantity -=  data.quantity;

        // console.log(ticketCategory.quantity);
        await events.save();

        console.log(totalPrice);

         
         
        //  console.log(ticketCategory)
                 
        const reservation =   await this.reservModel.create({
             eventId: new mongoose.Types.ObjectId(data.eventID),
             ticketCategoryId: new mongoose.Types.ObjectId(data.ticketCatigoryId),
             quantity:data.quantity,
             totalPrice:totalPrice,
             status:"confirmed",

        });

        const qrCode = await QRCode.toDataURL(reservation._id.toString())

        reservation.qrCode = qrCode;
        await reservation.save()
        return reservation;

    }
    async  cancelReserv(id:string)
    {

        const  reservation =  await  this.reservModel.findById(id);
         if (!reservation)
             throw new NotFoundException("not found ");
        
        const event =  await this.eventService.getEventsById(reservation.eventId.toString())
        if (!event) 
            throw new NotFoundException("")
            
        const  ticketCategory  = event.ticketCategories.find(ticket => ticket._id.toString()  === reservation.ticketCategoryId.toString())
        if (!ticketCategory) 
            throw new NotFoundException("")

        console.log(ticketCategory.quantity);
        console.log(event);
        console.log(reservation);
        ticketCategory.quantity += reservation.quantity ;

        
        if (reservation.status === "cancelled")
            throw new  BadRequestException("allready  cancelled")

        await event.save();
            
        
        reservation.status = "cancelled";
        return await reservation.save();

    }

       async getReservation()
      {
          return await this.reservModel.find()
      }
       async getReservationById(id:string)
      {
          return await this.reservModel.findById(id);
      }
      
}
