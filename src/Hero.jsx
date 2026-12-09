import React from 'react';
import './hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-art" aria-hidden="true">
        <img className="hero-ledgers" src="/assets/hero/financial-ledgers.png" alt="" fetchPriority="high" />
        <img className="hero-region" src="/assets/hero/scan-region.svg" alt="" />
      </div>
      <div className="hero-scanline" aria-hidden="true" />
      <div className="hero-heading">
        <p>Hybrid OCR Intelligence · PaddleOCR &amp; TrOCR</p>
        <h1 id="hero-heading">Verify Every Financial Record</h1>
      </div>
      <div className="hero-ocr printed">
        <span>PADDLEOCR · TABLE</span>
        <strong>INV-001 · Product A</strong>
        <small>100 units · ₱1,000.00</small>
      </div>
      <div className="hero-ocr handwritten">
        <span>TROCR · HANDWRITTEN</span>
        <strong>"8 boxes damaged"</strong>
        <small>Variance: -₱8,000</small>
      </div>
      <div className="hero-scanbox" aria-hidden="true" />
      <div className="hero-readout">
        <b>Reconciliation Active</b>
        <pre>{'DOC   INV-001 / PO-8842\nPADDLE 99.2% PRINTED\nTROCR  94.8% HANDWRITTEN'}</pre>
      </div>
      <div className="hero-foot">
        <p>Hybrid OCR verification.<br />Built for distributors,<br />wholesalers, and finance teams.</p>
        <div className="hero-jumps">
          <a href="#modules">Skip to modules ↓</a>
          <a href="#modules" className="hero-explore"><span><img src="/assets/hero/scroll.svg" alt="" /></span> Scroll to explore</a>
        </div>
      </div>
      <span className="hero-grip" aria-hidden="true" />
    </section>
  );
}
