import React from 'react';
import Home from './Home';
import Menu from './Menu';
import Cart from './Cart';
import Checkout from './Checkout';
import OrderTracking from './OrderTracking';

const App = () => {
    return (
        <div>
            <Home />
            <Menu />
            <Cart />
            <Checkout />
            <OrderTracking />
        </div>
    );
};

export default App;