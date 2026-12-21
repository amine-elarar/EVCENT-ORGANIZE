import { Prop, SchemaFactory } from "@nestjs/mongoose"



export class Course
{
    @Prop({required:true})
    title:string
    @Prop({required:true})
    duration:number
}

export  const CourseSchema = SchemaFactory.createForClass(Course);