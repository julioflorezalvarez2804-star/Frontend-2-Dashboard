import Modal from './Modal'
import Button from './Button'

function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirming }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p className="text-sm text-slate-600 mb-6">{message}</p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose} disabled={confirming}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={confirming}>
          {confirming ? 'Eliminando...' : 'Eliminar'}
        </Button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
