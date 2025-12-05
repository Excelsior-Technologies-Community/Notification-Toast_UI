# Notification-Toast UI

A modern, lightweight React component library for displaying beautiful and customizable toast notifications. Built with React 19 and Vite for optimal performance and developer experience.

## 🚀 Features

- **Multiple Toast Types**: Success, Error, Info, and Warning notifications
- **Auto-dismiss**: Toasts automatically disappear after 3 seconds
- **Smooth Animations**: Slide-in and fade-out effects for a polished user experience
- **Customizable Styling**: Easy to customize colors, shadows, and animations via CSS
- **Lightweight**: Minimal dependencies, optimized for performance
- **TypeScript Support**: Includes TypeScript definitions for better development experience
- **Responsive Design**: Works seamlessly across all device sizes

## 📸 Screenshots

![Toast Notifications Demo](screenshot/N1.png)
![Success Toast](screenshot/N2.png)
![Error Toast](screenshot/N3.png)
![Info Toast](screenshot/N4.png)
![Warning Toast](screenshot/N5.png)

[View Demo Video](screenshot/Notification-ToastUi.mp4)

## 🛠️ Installation

```bash
npm install notification-toast-ui
```

or

```bash
yarn add notification-toast-ui
```

## 📖 Usage

### Basic Usage

```jsx
import { useState } from 'react';
import Toast from 'notification-toast-ui';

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
    <div>
      <button onClick={() => showToast("Success! Action completed.", "success")}>
        Show Success Toast
      </button>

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
    </div>
  );
}
```

### Toast Types

- `success` - Green background for success messages
- `error` - Red background for error messages
- `info` - Blue background for informational messages
- `warning` - Orange background for warning messages

## 🎨 Customization

### CSS Classes

The component uses the following CSS classes that you can override:

```css
.toast {
  /* Base toast styles */
}

.toast.success {
  /* Success toast styles */
}

.toast.error {
  /* Error toast styles */
}

.toast.info {
  /* Info toast styles */
}

.toast.warning {
  /* Warning toast styles */
}
```

### Custom Styling Example

```css
.toast {
  min-width: 300px;
  padding: 16px 24px;
  border-radius: 8px;
  font-family: 'Arial', sans-serif;
}

.toast.success {
  background: linear-gradient(135deg, #4caf50, #45a049);
  box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
}
```

## 📋 API Reference

### Toast Component Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `message` | `string` | Yes | - | The message to display in the toast |
| `type` | `string` | No | `'success'` | The type of toast: `'success'`, `'error'`, `'info'`, `'warning'` |
| `onClose` | `function` | Yes | - | Callback function called when toast should be closed |

## 🏗️ Development

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/your-username/notification-toast-ui.git
cd notification-toast-ui
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## 🧪 Testing

```bash
npm run test
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines

1. Follow the existing code style
2. Add tests for new features
3. Update documentation as needed
4. Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Powered by [Vite](https://vitejs.dev/)
- Styled with CSS animations

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.

---

Made with ❤️ by [Your Name]
