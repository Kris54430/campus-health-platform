import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle, Info, CheckCircle2 } from 'lucide-react';

export const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed with this action?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  loading = false,
  children
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {cancelText}
          </Button>
          <Button variant={variant} onClick={onConfirm} loading={loading}>
            {confirmText}
          </Button>
        </>
      }
    >
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <div
          style={{
            padding: '10px',
            borderRadius: '12px',
            backgroundColor: variant === 'danger' ? '#fee2e2' : '#e0f2fe',
            color: variant === 'danger' ? '#ef4444' : '#0284c7',
            flexShrink: 0
          }}
        >
          {variant === 'danger' ? <AlertTriangle size={24} /> : <Info size={24} />}
        </div>
        <div>
          <p style={{ color: '#334155', fontSize: '0.9375rem', lineHeight: 1.5, marginBottom: '0.75rem' }}>
            {message}
          </p>
          {children}
        </div>
      </div>
    </Modal>
  );
};
