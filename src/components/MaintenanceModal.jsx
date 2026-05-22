import React, { useState } from 'react';
import './Modal.css';

const MaintenanceModal = ({ isOpen, onClose, onSave, units }) => {
  const [formData, setFormData] = useState({
    unitId: '',
    checkIn: '',
    checkOut: '',
    description: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
        <div className="modal-header" style={{ backgroundColor: 'var(--status-unavailable)', color: 'white' }}>
          <h2 style={{ color: 'white' }}>Bloqueo por Mantenimiento</h2>
          <button className="close-btn" onClick={onClose} style={{ color: 'white' }}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>Unidad a Bloquear</label>
            <select name="unitId" value={formData.unitId} onChange={handleChange} required>
              <option value="">Seleccione...</option>
              {units.map(u => (
                <option key={u.id} value={u.id}>{u.id} - {u.type}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Desde (Fecha Inicio)</label>
              <input type="date" name="checkIn" value={formData.checkIn} onChange={handleChange} required />
            </div>
            
            <div className="form-group">
              <label>Hasta (Fecha Fin)</label>
              <input type="date" name="checkOut" value={formData.checkOut} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Motivo / Descripción</label>
            <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="Ej. Reparación de aire acondicionado" required />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-primary" style={{ backgroundColor: 'var(--status-unavailable)' }}>Confirmar Bloqueo</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaintenanceModal;
