// Datos simulados para iniciar el desarrollo

export const units = [
  { id: '211 A', type: 'Uno (Mono)', status: 'available' },
  { id: '203 B', type: 'Uno (Mono)', status: 'available' },
  { id: '101 E', type: 'Uno (Mono)', status: 'available' },
  { id: '301 A', type: 'Dos (Amb.)', status: 'available' },
  { id: '402 C', type: 'Dos (Amb.)', status: 'available' }
];

export const clients = [
  { id: 1, name: 'PUPPO', document: '12345678', phone: '11223344', email: 'puppo@test.com' },
  { id: 2, name: 'IBAÑEZ', document: '87654321', phone: '44332211', email: 'ibanez@test.com' },
  { id: 3, name: 'GUAGLIANONI', document: '11223344', phone: '55667788', email: 'guag@test.com' },
  { id: 4, name: 'ESTEVES', document: '44332211', phone: '88776655', email: 'esteves@test.com' }
];

export const bookings = [
  {
    id: 1,
    unitId: '211 A',
    clientId: 1,
    checkIn: '2026-03-27',
    checkOut: '2026-03-30',
    earlyCheckIn: false,
    lateCheckOut: false,
    amount: 150000,
    paymentStatus: 'pagado',
    paymentDate: '2026-03-25'
  },
  {
    id: 2,
    unitId: '211 A',
    clientId: 2,
    checkIn: '2026-04-01',
    checkOut: '2026-04-03',
    earlyCheckIn: true,
    lateCheckOut: false,
    amount: 80000,
    paymentStatus: 'pagado',
    paymentDate: '2026-03-20'
  },
  {
    id: 3,
    unitId: '203 B',
    clientId: 3,
    checkIn: '2026-03-27',
    checkOut: '2026-03-30',
    earlyCheckIn: false,
    lateCheckOut: false,
    amount: 140000,
    paymentStatus: 'pendiente',
    paymentDate: null
  },
  {
    id: 4,
    unitId: '301 A',
    clientId: 4,
    checkIn: '2026-03-27',
    checkOut: '2026-03-29',
    earlyCheckIn: false,
    lateCheckOut: true,
    amount: 120000,
    paymentStatus: 'pagado',
    paymentDate: '2026-03-26'
  }
];
