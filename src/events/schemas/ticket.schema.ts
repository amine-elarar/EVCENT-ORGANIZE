import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";


@Schema({timestamps:true})
export class TicketCategory
{
    @Prop({required:true})

    name:string

    @Prop({required:true})
    price:number
    
    @Prop({required:true})
    quantity:number

    // @Prop({ type:mongoose.Types.ObjectId , ref:'Events' , required:true})
    // eventId:string

}

export  const  ticketSchema =  SchemaFactory.createForClass(TicketCategory);