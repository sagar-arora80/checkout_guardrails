import './Checkout.css'; // Reusing styles for consistency
import './OrderConfirmed.css';

const OrderConfirmed = ({ etaRange, conditionContext }) => {
    return (
        <div className="checkout-container order-confirmed">
            <div className="success-animation">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>

            <h1>Order Confirmed</h1>
            <p className="order-subtitle">Your food is being prepared.</p>

            <div className="eta-section heavy-rain locked-state">
                <div className="eta-header">
                    <span className="eta-label">Estimated Delivery</span>
                    <span className="locked-badge">
                        Locked
                    </span>
                </div>
                <div className="eta-range">
                    {etaRange}
                </div>
                <div className="eta-context">
                    {conditionContext}
                </div>
                <p className="eta-disclaimer">
                    The delivery time range is finalized and will not change.
                </p>
            </div>

            <div className="support-actions">
                <button className="secondary-btn">Track Order</button>
                <button className="text-btn">Get Help</button>
            </div>
        </div>
    );
};

export default OrderConfirmed;
