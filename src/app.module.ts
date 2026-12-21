import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EventsModule } from './events/events.module.js';
import { MongooseModule } from '@nestjs/mongoose';


import 'dotenv/config'
import { EventsService } from './events/events.service.js';

const mongoUrl = process.env.MONGO_URL
if (!mongoUrl)
    throw new Error("invalid  Url ");


@Module({
  imports: [MongooseModule.forRoot(mongoUrl) , EventsModule],
  controllers: [AppController , ],
  providers: [AppService , ],
})
export class AppModule {}
