import { Body, Controller, Delete, Get,  Param,  ParseIntPipe,  Patch,  Post, Query } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EvnetsDto, UpdateEventDto } from './DTO/events.dto.js';

@Controller('api/events')
export class EventsController {

    constructor(private eventService:EventsService) {}

    @Post()
    createEvent(@Body() data:EvnetsDto)
    {
        return  this.eventService.createEvent(data)
    }


    @Get()
    getEvents()
    {
        return  this.eventService.getEvents()
    }

     @Get('pagination') 
    getPagination(@Query('page', ParseIntPipe) page:number ,@Query('limit', ParseIntPipe) limit:number )
    {  
        return this.eventService.getPagination(limit , page);
    }

      //

    @Get('fl')
    FiletrBycategory(@Query('category')category:string)
    {
        return  this.eventService.FilterBycategory(category);
    }
    @Get('sr')
    SercheEvents(@Query('title')title:string)
    {
        return  this.eventService.Search(title)
    }

     @Get(':id')
    getEventsById(@Param('id') id:string)
    {
        return  this.eventService.getEventsById(id)
    }


    @Patch(':id')
     UpdateEvnet(@Body()data:UpdateEventDto, @Param('id')id:string)
     {
        return  this.eventService.UpdateEvent(id, data)

     }

     @Delete(':id')  
     DeleteEvent(@Param('id')id:string) { return  this.eventService.DeleteEvent(id)}
     
    
    

}
