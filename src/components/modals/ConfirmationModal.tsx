import React from 'react';
import { Dialog, DialogPanel, DialogTitle, Description } from '@headlessui/react';
import BaseButton from '../base/BaseButton';

interface ConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel'
}) => {
  return (
    <Dialog open={isOpen} onClose={onCancel} className="relative z-50">
      <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 animate-fade-in">
          <div className="p-6 border-b border-gray-200">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {title}
            </DialogTitle>
          </div>
          <div className="p-6">
            <Description className="text-gray-600">
              {message}
            </Description>
          </div>
          <div className="px-6 py-4 bg-gray-50 rounded-b-lg flex justify-end space-x-3">
            <BaseButton
              variant="primary"
              onClick={onCancel}
            >
              {cancelText}
            </BaseButton>
            <BaseButton
              variant="danger"
              onClick={onConfirm}
            >
              {confirmText}
            </BaseButton>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default ConfirmationModal;