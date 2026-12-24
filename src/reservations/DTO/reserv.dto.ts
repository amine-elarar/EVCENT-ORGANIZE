import { IsInt, IsMongoId, IsOptional, Min } from "class-validator";



export class ReservationDto
{
    @IsMongoId()
    eventID:string
    
    @IsMongoId()
    ticketCatigoryId:string

    @IsInt()
    @Min(1)
    quantity:number
    
    @IsOptional()
    totalPrice:number
}
