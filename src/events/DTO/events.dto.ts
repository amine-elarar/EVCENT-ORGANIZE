import { IsArray, IsMongoId, IsNotEmpty, IsOptional } from "class-validator"



export class  EvnetsDto
{
    
    
    @IsNotEmpty()
    title:string

    @IsNotEmpty()
    description:string
    @IsNotEmpty()
    date:Date
    @IsNotEmpty()
    category:string
    
    @IsOptional()

    @IsArray()
    @IsMongoId({each:true})
    ticketCategories?:string[]
}