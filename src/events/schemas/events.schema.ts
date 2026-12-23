import { Prop, Schema, SchemaFactory  } from "@nestjs/mongoose";
import mongoose from "mongoose";



@Schema()
export class TicketCategory
{
    _id:mongoose.Types.ObjectId
    @Prop({required:true})
    name:string

    @Prop({required:true , min:50})
    price:number
    
    @Prop({required:true, min:0, validate:Number.isInteger})
    quantity:number

    // @Prop({ type:mongoose.Types.ObjectId , ref:'Events' , required:true})
    // eventId:string
}

export  const  ticketSchema =  SchemaFactory.createForClass(TicketCategory);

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
    
    @Prop({ type: [ticketSchema], default: [] })
    ticketCategories: TicketCategory[];
    
    // @Prop({type: [{ type:Types.ObjectId , ref:'TicketCategory'}] , default:[]})
    // ticketcategories:Types.ObjectId[]
}

export const  EventSchema = SchemaFactory.createForClass(Event);