export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export const calculateDiscountedPrice = (price, discount) => {
    if (discount < 0 || discount > 100) {
        throw new Error('Discount must be between 0 and 100');
    }
    return price - (price * (discount / 100));
};

export const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};