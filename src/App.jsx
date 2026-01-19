import { useState } from 'react'
import Checkout from './components/Checkout'
import OrderConfirmed from './components/OrderConfirmed'
import './App.css'

function App() {
  const [view, setView] = useState('checkout'); // 'checkout' | 'confirmed'

  // Guardrail: Define ETA data at the top level so it remains constant across the transition
  // In a real app, this would come from an API and be frozen in state upon order creation
  const [orderState] = useState({
    etaRange: "45–60 mins",
    conditionContext: "(due to heavy rain)"
  });

  const handlePlaceOrder = () => {
    // Transition to confirmed state
    setView('confirmed');
    // Note: We do NOT re-fetch or recalculate ETA here. 
    // The visual guardrail is enforced by passing the same orderState.
  };

  return (
    <>
      {view === 'checkout' && (
        <Checkout
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {view === 'confirmed' && (
        <OrderConfirmed
          etaRange={orderState.etaRange}
          conditionContext={orderState.conditionContext}
        />
      )}
    </>
  )
}

export default App
