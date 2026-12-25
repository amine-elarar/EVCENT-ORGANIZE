import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Event } from "../../events/schemas/events.schema.js";
import { Reservation } from "../schema/reserv.schema.js";

@Injectable()
export class SeederService implements OnModuleInit {

    constructor(
        @InjectModel(Event.name)
        private readonly eventModel: Model<Event>,

        @InjectModel(Reservation.name)
        private readonly reservationModel: Model<Reservation>
    ) {}

    async onModuleInit() {
        await this.seeder();
        await this.seedReservations();
    }

    async seeder() {
        const countEvents = await this.eventModel.countDocuments();

        if (countEvents > 0)
            return "Events already exist";

        await this.eventModel.insertMany([
            {
                title: "Web Development Conference",
                description: "A conference about web development",
                date: new Date("2027-03-15"),
                category: "Technology",
                ticketCategories: [
                    { name: "VIP", price: 400, quantity: 50 },
                    { name: "Standard", price: 100, quantity: 150 },
                    { name: "Student", price: 50, quantity: 100 }
                ]
            },
            {
                title: "AI Conference",
                description: "A conference about artificial intelligence",
                date: new Date("2027-04-20"),
                category: "Technology",
                ticketCategories: [
                    { name: "VIP", price: 500, quantity: 30 },
                    { name: "Standard", price: 150, quantity: 100 }
                ]
            },
            {
                title: "Music Festival",
                description: "A music festival event",
                date: new Date("2027-05-20"),
                category: "Music",
                ticketCategories: [
                    { name: "VIP", price: 300, quantity: 40 },
                    { name: "Standard", price: 100, quantity: 200 }
                ]
            }
        ]);

        return "Events seeded successfully";
    }

    async seedReservations() {
        const count = await this.reservationModel.countDocuments();

        if (count > 0)
            return "Reservations already exist";

        const events = await this.eventModel.find();

        if (events.length === 0)
            return "No events found";

        const reservations = [];

        for (const event of events) {
            for (const ticket of event.ticketCategories) {

                if (ticket.quantity > 0) {
                    reservations.push({
                        eventId: event._id,
                        ticketCategoryId: ticket._id,
                        quantity: 2,
                        totalPrice: ticket.price * 2,
                        status: "confirmed"
                    });
                }
            }
        }

        await this.reservationModel.insertMany(reservations);

        return "Reservations seeded successfully";
    }
}