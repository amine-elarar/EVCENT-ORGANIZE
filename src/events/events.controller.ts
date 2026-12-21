import { Body, Controller, Get,  Post } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EvnetsDto } from './DTO/events.dto.js';

@Controller('events')
export class EventsController {

    constructor(private eventService:EventsService) {}



    @Post()
    create(@Body() data:EvnetsDto)
    {
        return data.category
    }
     
    

}
