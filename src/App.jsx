import { useState } from "react";
import "./App.css";
import Toast from "./components/Toast";

function App() {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type) => {
    const id = Date.now();
    const newToast = { id, message, type };
    setToasts([...toasts, newToast]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <>
      <h1>Notification / Toast UI</h1>

      <div className="buttons-container">
        <button onClick={() => showToast("Success! Action completed.", "success")}>
          Show Success
        </button>

        <button onClick={() => showToast("Something went wrong!", "error")}>
          Show Error
        </button>

        <button onClick={() => showToast("Here is some information.", "info")}>
          Show Info
        </button>

        <button onClick={() => showToast("Warning! Check this out.", "warning")}>
          Show Warning
        </button>
      </div>

      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </>
  );
}

export default App;
