import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { ReservationsService } from './reservations.service.js';
import { Reservation } from './schema/reserv.schema.js';
import { EventsService } from '../events/events.service.js';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('ReservationsService', () => {
  let service: ReservationsService;

  const mockReservationModel = {
    findById: jest.fn(),
  };

  const mockEventsService = {
    getEventsById: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReservationsService,
        {
          provide: getModelToken(Reservation.name),
          useValue: mockReservationModel,
        },
        {
          provide: EventsService,
          useValue: mockEventsService,
        },
      ],
    }).compile();

    service = module.get<ReservationsService>(ReservationsService);

    jest.clearAllMocks();
  });

  it('should restore ticket quantity when reservation is cancelled', async () => {
    const reservation: any = {
      eventId: 'event123',
      ticketCategoryId: 'category123',
      quantity: 3,
      status: 'confirmed',
      save: jest.fn().mockResolvedValue(true),
    };

    const ticketCategory: any = {
      _id: 'category123',
      quantity: 97,
    };

    const event: any = {
      ticketCategories: [ticketCategory],
      save: jest.fn().mockResolvedValue(true),
    };

    mockReservationModel.findById.mockResolvedValue(reservation);
    mockEventsService.getEventsById.mockResolvedValue(event);

    await service.cancelReserv('reservation123');

    expect(ticketCategory.quantity).toBe(100);
    expect(event.save).toHaveBeenCalled();
    expect(reservation.status).toBe('cancelled');
    expect(reservation.save).toHaveBeenCalled();
  });

  it('should throw NotFoundException if reservation does not exist', async () => {
    mockReservationModel.findById.mockResolvedValue(null);

    await expect(
      service.cancelReserv('invalidId'),
    ).rejects.toThrow(NotFoundException);
  });

  it('should throw BadRequestException if reservation is already cancelled', async () => {
    mockReservationModel.findById.mockResolvedValue({
      status: 'cancelled',
    });

    await expect(
      service.cancelReserv('reservation123'),
    ).rejects.toThrow(BadRequestException);
  });
});