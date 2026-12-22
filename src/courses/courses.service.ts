import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from './Schema/courses.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class CoursesService {
    constructor(@InjectModel(Course.name) private courseService:Model<Course>){}


    createCourse()
    {
        
    }
}
