import { Module } from '@nestjs/common';
import { CoursesController } from './courses.controller.js';
import { CoursesService } from './courses.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import {  Course, CourseSchema } from './Schema/courses.schema.js';


@Module({
    imports:[ MongooseModule.forFeature([{name:Course.name, schema:CourseSchema}])],
    controllers:[CoursesController],
    providers:[CoursesService],
})
export class CoursesModule {}
