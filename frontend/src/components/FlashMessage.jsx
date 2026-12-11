function FlashMessage({ message, type = "success" }) {
  if (!message) return null;

  return (
    <div className={`flash-message ${type}`}>
      {message}
    </div>
  );
}

export default FlashMessage;
