import { useState } from 'react';
import MobileLayout from './MobileLayout';
import './Checkout.css';

const Checkout = ({ onPlaceOrder }) => {
    const [cutlery, setCutlery] = useState(false);

    return (
        <MobileLayout title="Checkout" showBack={true}>
            <div className="checkout-content">

                {/* P1-A: Contextual Delivery Risk Banner */}
                <div className="risk-banner">
                    <span className="risk-icon">⚠️</span>
                    <span className="risk-text">Due to heavy rain in your area, deliveries may take longer than usual today.</span>
                </div>

                {/* Delivery Address Section */}
                <section className="checkout-section">
                    <div className="section-header">
                        <h3>Delivery Address</h3>
                        <button className="edit-btn">Edit</button>
                    </div>
                    <div className="address-card">
                        <div className="address-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                        </div>
                        <div className="address-details">
                            <span className="address-label">Home</span>
                            <span className="address-text">123 Main St, Apt 4B</span>
                        </div>
                    </div>
                </section>

                {/* ETA Section (Guardrail Highlighting) */}
                <div className="eta-section heavy-rain">
                    <div className="eta-header">
                        <span className="eta-label">Estimated Delivery</span>
                    </div>
                    <div className="eta-range">45–60 mins</div>
                    <div className="eta-context">(due to heavy rain)</div>

                    {/* P1-B: ETA Confidence & Lock Indicator */}
                    <div className="eta-confidence">
                        <span className="confidence-dot moderate"></span>
                        Delivery time has moderate confidence
                    </div>
                    <p className="eta-subtext">We’ve added buffer to avoid surprises.</p>

                    {/* P1-C: Cancellation Fairness Cue */}
                    <div className="fairness-cue">
                        <span className="info-icon">ℹ️</span>
                        You can cancel free of charge if delivery takes longer than promised.
                    </div>
                </div>

                {/* Order Summary Section */}
                <section className="checkout-section">
                    <h3>Order Summary</h3>
                    <div className="order-item">
                        <div className="item-qty">2x</div>
                        <div className="item-info">
                            <span className="item-name">Spicy Miso Ramen</span>
                            <span className="item-desc">Extra chashu, Hard noodles</span>
                        </div>
                        <span className="item-price">$32.00</span>
                    </div>
                    <div className="order-item">
                        <div className="item-qty">1x</div>
                        <div className="item-info">
                            <span className="item-name">Gyoza</span>
                        </div>
                        <span className="item-price">$8.00</span>
                    </div>

                    <div className="cutlery-toggle">
                        <span className="toggle-label">Include Cutlery</span>
                        <button
                            className={`toggle-switch ${cutlery ? 'active' : ''}`}
                            onClick={() => setCutlery(!cutlery)}
                        >
                            <div className="toggle-knob"></div>
                        </button>
                    </div>
                </section>

                {/* Payment Method Section */}
                <section className="checkout-section">
                    <div className="section-header">
                        <h3>Payment Method</h3>
                    </div>
                    <div className="payment-card">
                        <div className="payment-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                                <line x1="1" y1="10" x2="23" y2="10"></line>
                            </svg>
                        </div>
                        <div className="payment-details">
                            <span>Visa ending in 4242</span>
                        </div>
                        <div className="payment-check">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* Totals */}
                <div className="totals-section">
                    <div className="total-row">
                        <span>Subtotal</span>
                        <span>$40.00</span>
                    </div>
                    <div className="total-row">
                        <span>Delivery Fee</span>
                        <span>$5.99</span>
                    </div>
                    {/* P1-D: Surge / Condition Fee Explanation */}
                    <div className="total-row">
                        <span className="fee-label-group">
                            Bad Weather Fee
                            <div className="tooltip-container">
                                <span className="info-icon-small">?</span>
                                <span className="tooltip-text">Bad weather fee helps ensure delivery partners are compensated fairly during difficult conditions.</span>
                            </div>
                        </span>
                        <span>$2.00</span>
                    </div>
                    <div className="total-row grand-total">
                        <span>Total</span>
                        <span>$47.99</span>
                    </div>
                </div>

            </div>

            {/* Sticky Bottom Bar */}
            <div className="sticky-footer">
                {/* P1-E: Subtle Commitment Reminder */}
                <p className="commitment-reminder">
                    Delivery conditions are not ideal today. Please confirm if you’d like to proceed.
                </p>
                <button className="place-order-btn" onClick={onPlaceOrder}>
                    Place Order
                </button>
            </div>
        </MobileLayout>
    );
};

export default Checkout;
