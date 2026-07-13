import React from 'react';
import { AmigoFormWrapper } from './AmigoFormWrapper';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <main className="main-content">
        <header className="header">
          <h1 className="title">Amigo Portal</h1>
          <p className="subtitle">Secure, Dynamic, Premium Form Rendering</p>
        </header>

        <section className="form-section">
          <div>
            <AmigoFormWrapper formId="b34f14e4-ef89-42a7-a01f-955f8075fb4f" />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
