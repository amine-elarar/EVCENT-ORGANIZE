import { Body, Controller, Get,  Param,  Post } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EvnetsDto } from './DTO/events.dto.js';
import { TicketDto } from './DTO/ticket.dto.js';

@Controller('events')
export class EventsController {

    constructor(private eventService:EventsService) {}

    @Post()
    createEvent(@Body() data:EvnetsDto)
    {
        return  this.eventService.createEvent(data)
    }

    @Post('ticket')
    createTicket(@Body()data:TicketDto)
    {
        return  this.eventService.createTicket(data)
    }
    @Get()
    getEvents()
    {
        return  this.eventService.getEvents()
    }
    

     @Get(':id')
    getEventsById(@Param('id') id:string)
    {
        return  this.eventService.getEventsById(id)
    }
    

}
