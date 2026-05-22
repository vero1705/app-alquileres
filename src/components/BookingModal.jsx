import React, { useState } from 'react';
import './Modal.css';

const BookingModal = ({ isOpen, onClose, onSave, units }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    document: '',
    unitId: '',
    checkIn: '',
    checkOut: '',
    earlyCheckIn: false,
    lateCheckOut: false,
    amount: '',
    paymentStatus: 'pendiente'
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Nueva Reserva / Cotizador</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          
          <div className="form-section">
            <h3 className="section-title">Datos del Huésped</h3>
            <div className="form-group">
              <label>Cliente (Nombre y Apellido)</label>
              <input type="text" name="clientName" value={formData.clientName} onChange={handleChange} placeholder="Ej. Juan Pérez" required />
            </div>
            
            <div className="form-group">
              <label>Documento (DNI/Pasaporte)</label>
              <input type="text" name="document" value={formData.document} onChange={handleChange} placeholder="Ej. 12345678" required />
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title">Detalles de la Estadía</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Unidad Asignada</label>
                <select name="unitId" value={formData.unitId} onChange={handleChange} required>
                  <option value="">Seleccione...</option>
                  {units.filter(u => u.status !== 'maintenance').map(u => (
                    <option key={u.id} value={u.id}>{u.id} - {u.type}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Monto Total ($)</label>
                <input type="number" name="amount" value={formData.amount} onChange={handleChange} placeholder="Ej. 150000" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Check-in</label>
                <input type="date" name="checkIn" value={formData.checkIn} onChange={handleChange} required />
                <label className="checkbox-label mt-2">
                  <input type="checkbox" name="earlyCheckIn" checked={formData.earlyCheckIn} onChange={handleChange} />
                  Requiere Early Check-in
                </label>
              </div>
              
              <div className="form-group">
                <label>Check-out</label>
                <input type="date" name="checkOut" value={formData.checkOut} onChange={handleChange} required />
                <label className="checkbox-label mt-2">
                  <input type="checkbox" name="lateCheckOut" checked={formData.lateCheckOut} onChange={handleChange} />
                  Requiere Late Check-out
                </label>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title">Cobranza</h3>
            <div className="form-group">
              <label>Estado actual del Pago</label>
              <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange}>
                <option value="pendiente">Pendiente (A pagar)</option>
                <option value="señado">Señado (Pago parcial)</option>
                <option value="pagado">Pagado (Completado)</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-primary">Confirmar Reserva</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
