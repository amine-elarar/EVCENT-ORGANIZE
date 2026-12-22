import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EventsModule } from './events/events.module.js';
import { MongooseModule } from '@nestjs/mongoose';


import 'dotenv/config'
import { EventsService } from './events/events.service.js';
import { CoursesModule } from './courses/courses.module.js';



const  mongoURL =   process.env.MONGO_URL;

if(!mongoURL)
  throw new Error(" Invalid url ");


@Module({
  imports: [ MongooseModule.forRoot(mongoURL)
     , EventsModule
    ],
  controllers: [AppController , ],
  providers: [AppService , ],
})
export class AppModule {}
