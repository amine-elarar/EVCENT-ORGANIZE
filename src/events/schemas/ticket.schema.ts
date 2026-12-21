import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";


@Schema({timestamps:true})
export class TicketCategorySchema
{
    @Prop({required:true})
    name:string

    @Prop({required:true})
    price:number
    
    @Prop({required:true})
    quantity:number
}

export  const  ticketSchema =  SchemaFactory.createForClass(TicketCategorySchema);