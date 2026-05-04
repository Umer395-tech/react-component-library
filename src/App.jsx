import React, { useState } from 'react';
import Button from './components/Button';
import Card from './components/Card';
import Modal from './components/Modal';

function App() {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (id) => setActiveModal(id);
  const closeModal = () => setActiveModal(null);

  return (
    <div className="app">
      {/* ===== HERO HEADER ===== */}
      <header className="app-header">
        <div className="app-badge">⚡ React Component Library</div>
        <h1 className="app-title">Build Faster.<br />Ship Beautiful.</h1>
        <p className="app-subtitle">
          Advanced, reusable UI components — Buttons, Cards & Modals — ready to use in any React project.
        </p>
      </header>

      {/* ===== BUTTONS SECTION ===== */}
      <section className="section">
        <p className="section-title">Components</p>
        <h2 className="section-heading">🎯 Buttons</h2>

        <span className="label">Variants</span>
        <div className="btn-grid">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="success">Success</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>

        <span className="label">Sizes</span>
        <div className="btn-row">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="primary" size="xl">Extra Large</Button>
        </div>

        <span className="label">States</span>
        <div className="btn-row">
          <Button variant="primary" icon="🚀">With Icon</Button>
          <Button variant="primary" loading>Loading...</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>

        <span className="label">Full Width</span>
        <div style={{ maxWidth: '400px' }}>
          <Button variant="primary" fullWidth>Full Width Button</Button>
        </div>
      </section>

      <div className="divider" />

      {/* ===== CARDS SECTION ===== */}
      <section className="section">
        <p className="section-title">Components</p>
        <h2 className="section-heading">🃏 Cards</h2>

        <div className="card-grid">
          {/* Default Card */}
          <Card
            title="Default Card"
            subtitle="UI Component"
            badge="New"
            badgeColor="blue"
            description="A clean default card with badge, title, subtitle and description. Perfect for content display."
            actions={
              <>
                <Button variant="primary" size="sm">Explore</Button>
                <Button variant="ghost" size="sm">Learn More</Button>
              </>
            }
            footer={<><span>⭐ 4.9 Rating</span><span>2.4k Users</span></>}
          />

          {/* Gradient Card */}
          <Card
            variant="gradient"
            title="Gradient Card"
            subtitle="Premium Feature"
            badge="Pro"
            badgeColor="purple"
            description="Enhanced gradient background gives a premium feel. Ideal for highlighting special content or features."
            actions={
              <Button variant="primary" size="sm" fullWidth>Get Started →</Button>
            }
          />

          {/* Neon Card */}
          <Card
            variant="neon"
            title="Neon Glow Card"
            subtitle="Dark Theme"
            badge="Hot"
            badgeColor="red"
            description="Neon border glow effect for cyberpunk and dark mode aesthetics. Stunning on dark backgrounds."
            actions={
              <>
                <Button variant="danger" size="sm">Delete</Button>
                <Button variant="outline" size="sm">Edit</Button>
              </>
            }
            footer={<><span>🔥 Trending</span><span>128 views</span></>}
          />
        </div>
      </section>

      <div className="divider" />

      {/* ===== MODALS SECTION ===== */}
      <section className="section">
        <p className="section-title">Components</p>
        <h2 className="section-heading">💬 Modals</h2>

        <div className="modal-grid">
          <Button variant="primary" onClick={() => openModal('default')}>
            Default Modal
          </Button>
          <Button variant="danger" onClick={() => openModal('danger')}>
            Danger Modal
          </Button>
          <Button variant="success" onClick={() => openModal('success')}>
            Success Modal
          </Button>
          <Button variant="outline" onClick={() => openModal('large')}>
            Large Modal
          </Button>
          <Button variant="secondary" onClick={() => openModal('glass')}>
            Glass Modal
          </Button>
        </div>

        {/* Default Modal */}
        <Modal
          isOpen={activeModal === 'default'}
          onClose={closeModal}
          title="Welcome to the Library 👋"
          subtitle="React Component Library v1.0"
          size="md"
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={closeModal}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={closeModal}>Get Started</Button>
            </>
          }
        >
          <p>This is a default modal with smooth animations, keyboard support (Esc to close), overlay click to close, and fully customizable footer actions.</p>
          <br />
          <p>Built with React hooks, accessible ARIA attributes, and scroll lock on open.</p>
        </Modal>

        {/* Danger Modal */}
        <Modal
          isOpen={activeModal === 'danger'}
          onClose={closeModal}
          title="Delete Item?"
          subtitle="This action cannot be undone"
          size="sm"
          variant="danger"
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={closeModal}>Cancel</Button>
              <Button variant="danger" size="sm" onClick={closeModal}>Yes, Delete</Button>
            </>
          }
        >
          <p>Are you sure you want to permanently delete this item? All associated data will be removed from our servers.</p>
        </Modal>

        {/* Success Modal */}
        <Modal
          isOpen={activeModal === 'success'}
          onClose={closeModal}
          title="Payment Successful! 🎉"
          subtitle="Transaction ID: #TXN-2024-001"
          size="sm"
          variant="success"
          footer={
            <Button variant="success" size="sm" fullWidth onClick={closeModal}>
              Continue to Dashboard
            </Button>
          }
        >
          <p>Your payment of <strong>$99.00</strong> has been processed successfully. A receipt has been sent to your email.</p>
        </Modal>

        {/* Large Modal */}
        <Modal
          isOpen={activeModal === 'large'}
          onClose={closeModal}
          title="Terms & Conditions"
          subtitle="Please read carefully before proceeding"
          size="lg"
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={closeModal}>Decline</Button>
              <Button variant="primary" size="sm" onClick={closeModal}>Accept & Continue</Button>
            </>
          }
        >
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <br />
          <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.</p>
          <br />
          <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </Modal>

        {/* Glass Modal */}
        <Modal
          isOpen={activeModal === 'glass'}
          onClose={closeModal}
          title="Glass Effect Modal"
          subtitle="Frosted glass aesthetic"
          size="md"
          variant="glass"
          footer={
            <>
              <Button variant="outline" size="sm" onClick={closeModal}>Close</Button>
              <Button variant="primary" size="sm" onClick={closeModal}>Confirm</Button>
            </>
          }
        >
          <p>This modal uses a frosted glass effect with backdrop-filter blur. It creates a beautiful layered depth effect over any background.</p>
        </Modal>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 24px', color: 'var(--text-muted)', fontSize: '14px', borderTop: '1px solid var(--border)' }}>
        Built with ❤️ using React + Vite &nbsp;|&nbsp; React Component Library © 2024
      </footer>
    </div>
  );
}

export default App;
