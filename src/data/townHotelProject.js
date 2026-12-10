import booking from '../assets/projects/town-hotel/booking.jpg';
import reception from '../assets/projects/town-hotel/reception.jpg';
import calendar from '../assets/projects/town-hotel/calendar.jpg';
import currentGuests from '../assets/projects/town-hotel/current-guests.jpg';
import pastReservations from '../assets/projects/town-hotel/past-reservations.jpg';
import invoice from '../assets/projects/town-hotel/invoice.jpg';
import reports from '../assets/projects/town-hotel/reports.jpg';

export const townHotelProject = {
  id: 'town-hotel-kenitra',
  link: 'https://github.com/bilaljarifa/hotelapp',
  stack: ['React', 'TypeScript', 'Laravel', 'MySQL'],
  gallery: [
    { image: booking, caption: 'hotelBooking' },
    { image: reception, caption: 'hotelReception' },
    { image: calendar, caption: 'hotelCalendar' },
    { image: currentGuests, caption: 'hotelCurrentGuests' },
    { image: pastReservations, caption: 'hotelPastReservations' },
    { image: invoice, caption: 'hotelInvoice' },
    { image: reports, caption: 'hotelReports' },
  ],
};
