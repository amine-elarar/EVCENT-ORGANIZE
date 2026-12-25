import { Prop, Schema,SchemaFactory } from "@nestjs/mongoose";
import  mongoose from "mongoose";

import { Event } from "../../events/schemas/events.schema.js";

@Schema()
export   class  Reservation
{
    @Prop({  type:mongoose.Schema.Types.ObjectId ,ref:Event.name ,   required:true})
    eventId:mongoose.Types.ObjectId 

    @Prop({type:mongoose.Schema.Types.ObjectId })
    ticketCategoryId:mongoose.Types.ObjectId
    
    @Prop({required:true, min:1})
    quantity:number
    
    @Prop()
    totalPrice:number

    @Prop({default:'confirmed'})
    status:string
    @Prop()
    qrCode:string
    


}

export const  ReservationSchema  = SchemaFactory.createForClass(Reservation)
