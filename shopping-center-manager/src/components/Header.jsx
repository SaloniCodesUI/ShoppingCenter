import React from 'react';

const Header = () => {
    return (
        <header>
            <h1>Shopping Center Manager</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/shops">Shops</a></li>
                    <li><a href="/about">About</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;