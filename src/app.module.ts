import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EventsModule } from './events/events.module.js';
import { MongooseModule } from '@nestjs/mongoose';


import  'dotenv/config';
import { EventsService } from './events/events.service.js';
import { ReservationsModule } from './reservations/reservations.module.js';
import { UsersModule } from './users/users.module.js';

const  mongoURI = process.env.MONGO_URL;
if(!mongoURI)
  throw new  Error('Invvaid uri')

@Module({
  imports: [  MongooseModule.forRoot(mongoURI),  EventsModule, ReservationsModule, UsersModule ],
  controllers: [AppController, ],
  providers: [AppService, ],
})
export class AppModule {}
