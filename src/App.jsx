import { useState } from 'react'
import CalendarGrid from './components/CalendarGrid'
import BookingModal from './components/BookingModal'
import BookingDetailsModal from './components/BookingDetailsModal'
import MaintenanceModal from './components/MaintenanceModal'
import PrintModal from './components/PrintModal'
import { units as initialUnits, bookings as initialBookings, clients as initialClients } from './data/mockData'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState(false);
  const [units, setUnits] = useState(initialUnits);
  const [clients, setClients] = useState(initialClients);
  const [bookings, setBookings] = useState(initialBookings);
  
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printMode, setPrintMode] = useState('month'); // 'month' o 'weeks'
  
  const today = new Date();
  const defaultMonth = String(today.getMonth() + 1).padStart(2, '0');
  const defaultYear = String(today.getFullYear());
  
  const [currentMonth, setCurrentMonth] = useState(defaultMonth);
  const [currentYear, setCurrentYear] = useState(defaultYear);

  // Generar próximos años
  const years = Array.from({length: 3}, (_, i) => today.getFullYear() + i);
  const months = [
    { value: '01', label: 'Enero' }, { value: '02', label: 'Febrero' },
    { value: '03', label: 'Marzo' }, { value: '04', label: 'Abril' },
    { value: '05', label: 'Mayo' }, { value: '06', label: 'Junio' },
    { value: '07', label: 'Julio' }, { value: '08', label: 'Agosto' },
    { value: '09', label: 'Septiembre' }, { value: '10', label: 'Octubre' },
    { value: '11', label: 'Noviembre' }, { value: '12', label: 'Diciembre' }
  ];

  const handleSaveBooking = (data) => {
    // Buscar si el cliente ya existe por documento, sino crearlo
    let client = clients.find(c => c.document === data.document);
    let clientId;
    
    if (client) {
      clientId = client.id;
    } else {
      clientId = clients.length + 1;
      const newClient = {
        id: clientId,
        name: data.clientName.toUpperCase(),
        document: data.document,
        phone: '',
        email: ''
      };
      setClients([...clients, newClient]);
    }

    const newBooking = {
      id: bookings.length + 1,
      unitId: data.unitId,
      clientId: clientId,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      earlyCheckIn: data.earlyCheckIn,
      lateCheckOut: data.lateCheckOut,
      amount: Number(data.amount),
      paymentStatus: data.paymentStatus,
      paymentDate: data.paymentStatus === 'pagado' ? new Date().toISOString().split('T')[0] : null
    };

    setBookings([...bookings, newBooking]);
  };

  const handleSaveMaintenance = (data) => {
    const newMaintenance = {
      id: bookings.length + 1,
      unitId: data.unitId,
      clientId: null, // No client for maintenance
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      isMaintenance: true,
      description: data.description
    };
    setBookings([...bookings, newMaintenance]);
  };

  const handleBookingClick = (booking) => {
    setSelectedBooking(booking);
    setIsDetailsModalOpen(true);
  };

  const handlePrevMonth = () => {
    let m = parseInt(currentMonth) - 1;
    let y = parseInt(currentYear);
    if (m === 0) { m = 12; y -= 1; }
    setCurrentMonth(String(m).padStart(2, '0'));
    setCurrentYear(String(y));
  };

  const handleNextMonth = () => {
    let m = parseInt(currentMonth) + 1;
    let y = parseInt(currentYear);
    if (m === 13) { m = 1; y += 1; }
    setCurrentMonth(String(m).padStart(2, '0'));
    setCurrentYear(String(y));
  };

  const handleToggleMaintenance = (unitId) => {
    if (window.confirm(`¿Deseas cambiar el estado de mantenimiento de la unidad ${unitId}?`)) {
      setUnits(units.map(u => {
        if (u.id === unitId) {
          return { ...u, status: u.status === 'maintenance' ? 'available' : 'maintenance' };
        }
        return u;
      }));
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="flex items-center gap-4">
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Gestión de Reservas</h1>
          
          <div className="month-selector no-print">
            <button className="month-nav-btn" onClick={handlePrevMonth} title="Mes anterior">❮</button>
            <select 
              className="month-select"
              value={`${currentYear}-${currentMonth}`}
              onChange={(e) => {
                const [year, month] = e.target.value.split('-');
                setCurrentYear(year);
                setCurrentMonth(month);
              }}
            >
              {years.map(y => (
                months.map(m => (
                  <option key={`${y}-${m.value}`} value={`${y}-${m.value}`}>
                    {m.label} {y}
                  </option>
                ))
              ))}
            </select>
            <button className="month-nav-btn" onClick={handleNextMonth} title="Mes siguiente">❯</button>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap items-center no-print" style={{ width: '100%' }}>
          <div className="flex gap-2 hide-on-mobile">
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Ocupación Hoy: 80%</span>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Check-ins: 2</span>
          </div>
          <button className="btn-secondary" onClick={() => setIsPrintModalOpen(true)}>🖨️</button>
          <button className="btn-secondary" style={{ color: 'var(--status-unavailable)', borderColor: 'var(--status-unavailable)' }} onClick={() => setIsMaintenanceModalOpen(true)}>Bloquear</button>
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>+ Nueva Reserva</button>
        </div>
      </header>
      
      <main className="main-content">
        <CalendarGrid 
          units={units} 
          bookings={bookings} 
          clients={clients} 
          onBookingClick={handleBookingClick}
          onToggleMaintenance={handleToggleMaintenance}
          currentYear={currentYear}
          currentMonth={currentMonth}
          printMode={printMode}
        />
      </main>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveBooking}
        units={units}
      />

      <BookingDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        booking={selectedBooking}
        client={selectedBooking ? clients.find(c => c.id === selectedBooking.clientId) : null}
        unit={selectedBooking ? units.find(u => u.id === selectedBooking.unitId) : null}
      />

      <MaintenanceModal
        isOpen={isMaintenanceModalOpen}
        onClose={() => setIsMaintenanceModalOpen(false)}
        onSave={handleSaveMaintenance}
        units={units}
      />

      <PrintModal 
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        onPrint={(mode) => {
          setPrintMode(mode);
          setTimeout(() => {
            window.print();
            // Optional: reset printMode back to 'month' after print dialog closes,
            // but we can leave it so the user sees what they printed.
          }, 100);
        }}
      />
    </div>
  )
}

export default App
