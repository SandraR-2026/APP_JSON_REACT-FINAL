import '../styles/Message.css'

const VARIANT_CLASSES = {
  success: 'message--success',
  error: 'message--error',
  info: 'message--info',
}

function Message({ type = 'info', children }) {
  const variantClass = VARIANT_CLASSES[type] || VARIANT_CLASSES.info
  const role = type === 'error' ? 'alert' : 'status'

  return (
    <p className={`message ${variantClass}`} role={role}>
      {children}
    </p>
  )
}

export default Message
