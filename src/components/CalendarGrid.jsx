import React from 'react';
import './CalendarGrid.css';

const daysInMonth = (year, month) => new Date(year, month, 0).getDate();

const CalendarGrid = ({ units, bookings, clients, onBookingClick, onToggleMaintenance, currentYear, currentMonth, printMode }) => {
  // Convert month to number (1-based for the function if we use 0 in new Date, but let's use standard JS dates: 0-11)
  // For new Date(year, month, 0), month should be the numeric value of the month we want.
  // E.g., March is 03, so parseInt('03') = 3. new Date(2026, 3, 0) gives March 31. This is perfect.
  const daysCount = daysInMonth(parseInt(currentYear), parseInt(currentMonth));
  const fullDaysArray = Array.from({ length: daysCount }, (_, i) => i + 1);

  let chunks = [fullDaysArray];
  if (printMode === 'weeks') {
    chunks = [];
    for (let i = 0; i < fullDaysArray.length; i += 7) {
      chunks.push(fullDaysArray.slice(i, i + 7));
    }
  }

  // Group units by type
  const groupedUnits = units.reduce((acc, unit) => {
    if (!acc[unit.type]) {
      acc[unit.type] = [];
    }
    acc[unit.type].push(unit);
    return acc;
  }, {});

  return (
    <div className="calendar-container">
      {chunks.map((daysArray, chunkIndex) => (
        <div key={`chunk-${chunkIndex}`} className={`calendar-grid ${printMode === 'weeks' ? 'print-week' : ''}`}>
          {printMode === 'weeks' && (
            <h3 className="only-print week-title">Semana del {daysArray[0]} al {daysArray[daysArray.length - 1]}</h3>
          )}
          
          {/* Header Row */}
          <div className="grid-row header-row">
            <div className="grid-cell unit-cell fixed-col header-cell">UNIDADES</div>
            {daysArray.map((day) => (
              <div key={`header-${day}`} className="grid-cell day-cell header-cell">
                {day}
              </div>
            ))}
          </div>

          {/* Units Rows */}
          {Object.entries(groupedUnits).map(([type, unitsOfType]) => (
            <React.Fragment key={type}>
              <div className="grid-row type-row">
                <div className="grid-cell unit-cell fixed-col type-cell">{type}</div>
                {daysArray.map((day) => (
                  <div key={`type-${type}-${day}`} className="grid-cell day-cell empty-cell"></div>
                ))}
              </div>
              
              {unitsOfType.map((unit) => (
                <div key={unit.id} className="grid-row unit-data-row">
                  <div 
                    className={`grid-cell unit-cell fixed-col ${unit.status === 'maintenance' ? 'maintenance' : ''}`}
                    onClick={() => onToggleMaintenance(unit.id)}
                    style={{ cursor: 'pointer' }}
                    title="Clic para cambiar estado de mantenimiento"
                  >
                    {unit.id}
                    {unit.status === 'maintenance' && <span style={{fontSize: '0.6rem', display: 'block', color: 'rgba(255,255,255,0.8)'}}>En Mantenimiento</span>}
                  </div>
                  
                  {/* For each day, we check if there's a booking */}
                  {daysArray.map((day) => {
                    const dateStr = `${currentYear}-${currentMonth.padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    
                    // Find booking that covers this day
                    const booking = bookings.find(b => {
                      return b.unitId === unit.id && b.checkIn <= dateStr && b.checkOut > dateStr;
                    });

                    if (booking) {
                      if (booking.isMaintenance) {
                        const isFirstDay = booking.checkIn === dateStr;
                        return (
                          <div key={`day-${unit.id}-${day}`} className="grid-cell day-cell maintenance-cell booked-cell" onClick={() => onBookingClick(booking)} style={{ cursor: 'pointer' }}>
                            {isFirstDay && <div className="booking-content" style={{ color: 'white' }}>[Mantenimiento: {booking.description}]</div>}
                          </div>
                        );
                      }

                      // Si es el primer día de la reserva
                      const isFirstDay = booking.checkIn === dateStr;
                      const client = clients.find(c => c.id === booking.clientId);
                      const statusClass = booking.paymentStatus === 'pagado' ? 'status-confirmed' : 'status-transition';
                      
                      return (
                        <div 
                          key={`day-${unit.id}-${day}`} 
                          className={`grid-cell day-cell booked-cell ${statusClass}`}
                          onClick={() => onBookingClick(booking)}
                          style={{ cursor: 'pointer' }}
                        >
                          {isFirstDay ? (
                            <div className="booking-content">
                              <span className="client-name">[{client?.name} {booking.paymentStatus === 'pagado' ? '/ Pagado' : ''}]</span>
                              {booking.earlyCheckIn && <span className="indicator early-checkin" title="Early Check-in"></span>}
                              {booking.lateCheckOut && <span className="indicator late-checkout" title="Late Check-out"></span>}
                            </div>
                          ) : null}
                        </div>
                      );
                    }

                    // Si el departamento está en mantenimiento y no hay reserva
                    if (unit.status === 'maintenance') {
                      return <div key={`day-${unit.id}-${day}`} className="grid-cell day-cell maintenance-cell"></div>;
                    }

                    return (
                      <div key={`day-${unit.id}-${day}`} className="grid-cell day-cell available-cell">
                        <span className="hover-text">(Libre)</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  );
};

export default CalendarGrid;
