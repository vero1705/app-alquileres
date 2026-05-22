import React from 'react';
import './Modal.css';

const BookingDetailsModal = ({ isOpen, onClose, booking, client, unit }) => {
  if (!isOpen || !booking) return null;
  // If it's a regular booking but client is missing for some reason, we might return null, but for maintenance client is null and that's fine.
  if (!booking.isMaintenance && !client) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Detalles de la Reserva</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          {booking.isMaintenance ? (
            <div className="detail-card">
              <h3>Bloqueo por Mantenimiento</h3>
              <p><strong>Unidad:</strong> {unit?.id} - {unit?.type}</p>
              <p><strong>Desde:</strong> {booking.checkIn}</p>
              <p><strong>Hasta:</strong> {booking.checkOut}</p>
              <p><strong>Motivo:</strong> {booking.description}</p>
            </div>
          ) : (
            <>
              <div className="detail-card">
                <h3>Datos del Huésped</h3>
                <p><strong>Nombre:</strong> {client.name}</p>
                <p><strong>Documento:</strong> {client.document}</p>
                {client.phone && <p><strong>Teléfono:</strong> {client.phone}</p>}
                {client.email && <p><strong>Email:</strong> {client.email}</p>}
              </div>

              <div className="detail-card mt-2">
                <h3>Datos de la Estadía</h3>
                <p><strong>Unidad:</strong> {unit?.id} - {unit?.type}</p>
                <p><strong>Check-in:</strong> {booking.checkIn} {booking.earlyCheckIn ? '(Early)' : ''}</p>
                <p><strong>Check-out:</strong> {booking.checkOut} {booking.lateCheckOut ? '(Late)' : ''}</p>
                <p><strong>Monto Total:</strong> ${booking.amount}</p>
                <p>
                  <strong>Estado del Pago:</strong> 
                  <span className={`status-badge ${booking.paymentStatus === 'pagado' ? 'bg-green' : 'bg-gray'}`}>
                    {booking.paymentStatus.toUpperCase()}
                  </span>
                </p>
              </div>
            </>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cerrar</button>
          {!booking.isMaintenance && (
            <button className="btn-primary" onClick={() => alert('Generando contrato en PDF...')}>Generar Contrato (PDF)</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsModal;
