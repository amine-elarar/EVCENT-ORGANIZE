import { IsString, IsNotEmpty, IsNumber, IsInt,IsMongoId, Min} from 'class-validator';

export class TicketDto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsInt()
    @Min(1)
    quantity: number;

    @IsMongoId()
    eventId: string;
}