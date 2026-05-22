import React, { useState } from 'react';
import './Modal.css';

const PrintModal = ({ isOpen, onClose, onPrint }) => {
  const [printType, setPrintType] = useState('month'); // 'month' | 'weeks'
  
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onPrint(printType);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Opciones de Impresión</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>Formato de Impresión</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'normal', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="printType" 
                  value="month" 
                  checked={printType === 'month'} 
                  onChange={(e) => setPrintType(e.target.value)} 
                />
                Mes Completo (Una sola grilla larga)
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'normal', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="printType" 
                  value="weeks" 
                  checked={printType === 'weeks'} 
                  onChange={(e) => setPrintType(e.target.value)} 
                />
                Por Semanas (Se divide en bloques de 7 días, ideal para hojas A4)
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-primary">🖨️ Preparar e Imprimir</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PrintModal;
