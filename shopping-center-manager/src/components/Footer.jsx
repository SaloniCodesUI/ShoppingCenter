import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} Shopping Center Manager. All rights reserved.</p>
                <p>Contact us: info@shoppingcentermanager.com</p>
            </div>
        </footer>
    );
};

export default Footer;