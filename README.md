# ⚡ React Component Library

> Advanced, reusable UI components — **Buttons**, **Cards**, and **Modals** — built with React + Vite.

---

## 📁 Project Structure

```
react-component-library/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.jsx       # Button component logic
│   │   │   ├── Button.css       # Button styles
│   │   │   └── index.js         # Export file
│   │   ├── Card/
│   │   │   ├── Card.jsx         # Card component logic
│   │   │   ├── Card.css         # Card styles
│   │   │   └── index.js         # Export file
│   │   └── Modal/
│   │       ├── Modal.jsx        # Modal component logic
│   │       ├── Modal.css        # Modal styles
│   │       └── index.js         # Export file
│   ├── App.jsx                  # Main demo showcase
│   ├── App.css                  # Global styles
│   └── main.jsx                 # React entry point
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js               # Vite configuration
└── README.md                    # This file
```

---

## 🚀 Installation

### Prerequisites
- Node.js v18+
- npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/react-component-library.git

# 2. Enter the project folder
cd react-component-library

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🎯 Components Usage

### 🔘 Button

```jsx
import Button from './components/Button';

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Danger</Button>
<Button variant="success">Success</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>

// States
<Button loading>Loading...</Button>
<Button disabled>Disabled</Button>
<Button icon="🚀">With Icon</Button>
<Button fullWidth>Full Width</Button>
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | string | `primary` | `primary`, `secondary`, `danger`, `success`, `outline`, `ghost` |
| `size` | string | `md` | `sm`, `md`, `lg`, `xl` |
| `loading` | boolean | `false` | Shows spinner |
| `disabled` | boolean | `false` | Disables button |
| `icon` | ReactNode | `null` | Icon before text |
| `fullWidth` | boolean | `false` | 100% width |
| `onClick` | function | - | Click handler |

---

### 🃏 Card

```jsx
import Card from './components/Card';

<Card
  title="Card Title"
  subtitle="Subtitle"
  description="Card description text here."
  badge="New"
  badgeColor="blue"
  variant="default"
  hover={true}
  actions={<Button variant="primary" size="sm">Action</Button>}
  footer={<span>Footer content</span>}
/>
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | - | Card title |
| `subtitle` | string | - | Small subtitle above title |
| `description` | string | - | Body text |
| `image` | string | - | Image URL |
| `badge` | string | - | Badge text |
| `badgeColor` | string | `blue` | `blue`, `green`, `red`, `yellow`, `purple` |
| `variant` | string | `default` | `default`, `glass`, `gradient`, `neon` |
| `hover` | boolean | `true` | Enable hover lift effect |
| `actions` | ReactNode | - | Action buttons area |
| `footer` | ReactNode | - | Card footer content |

---

### 💬 Modal

```jsx
import Modal from './components/Modal';

const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  subtitle="Optional subtitle"
  size="md"
  variant="default"
  footer={
    <>
      <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
      <Button variant="primary" onClick={() => setIsOpen(false)}>Confirm</Button>
    </>
  }
>
  <p>Modal body content here.</p>
</Modal>
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | boolean | - | Controls visibility |
| `onClose` | function | - | Close handler |
| `title` | string | - | Modal heading |
| `subtitle` | string | - | Sub-heading |
| `size` | string | `md` | `sm`, `md`, `lg`, `xl`, `full` |
| `variant` | string | `default` | `default`, `glass`, `danger`, `success` |
| `showCloseButton` | boolean | `true` | X button |
| `closeOnOverlay` | boolean | `true` | Click outside to close |
| `footer` | ReactNode | - | Footer content |

---

## 🛠️ Build for Production

```bash
npm run build
npm run preview
```

---

## 📦 Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool
- **CSS3** — Custom animations & design
- **Google Fonts** — Space Grotesk typography

---

## 👨‍💻 Author

Made for demo assignment submission.
