import { Body, Controller, Param, Patch, Post  , Get} from '@nestjs/common';
import { ReservationsService } from './reservations.service.js';
import { ReservationDto } from './DTO/reserv.dto.js';

@Controller('api/reservations')
export class ReservationsController {


    constructor(private  resevService:ReservationsService){}


    @Post()
    createReserv(@Body()data:ReservationDto)
    {
        return  this.resevService.createReserv(data);

    }
    @Patch('cancel/:id')
    CancelResserv(@Param('id')id:string)
    {
        return this.resevService.cancelReserv(id)
    }
    @Get()
    getReservations()
    {
        return this.resevService.getReservation()
    }
    @Get(':id')
    getReservationById(@Param('id') id:string)
    {
        return  this.resevService.getReservationById(id)
    }
}
