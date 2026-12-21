import { Prop, Schema, SchemaFactory  } from "@nestjs/mongoose";

import mongoose, { Types } from "mongoose";
import { ref } from "process";
import { IsOptional } from "class-validator";

@Schema({timestamps:true})

export class  Event
{
    @Prop({required:true})
    title:string
    
    @Prop({required:true})
    description:string

    @Prop({required:true})
    date:Date

    @Prop({required:true})
    category:string

    
    // @Prop({type: [{ type:Types.ObjectId , ref:'TicketCategory'}] , default:[]})
    // ticketcategories:Types.ObjectId[]
}

export const  EventSchema = SchemaFactory.createForClass(Event);