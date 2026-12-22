import { IsArray,IsNotEmpty, IsOptional,IsString,IsNumber,IsInt,Min,ValidateNested } from "class-validator";

import { Type } from "class-transformer";
import { PartialType } from "@nestjs/mapped-types";

export class TicketCategoryDto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsInt()
    @Min(0)
    quantity: number;
}

export class EvnetsDto  {

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNotEmpty()
    date: Date;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => TicketCategoryDto)
    ticketCategories?: TicketCategoryDto[];
}

export class UpdateEventDto  extends PartialType(EvnetsDto){}