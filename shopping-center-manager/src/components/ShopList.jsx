import React, { useEffect, useState } from 'react';
import { fetchShops } from '../services/api';

const ShopList = () => {
    const [shops, setShops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getShops = async () => {
            try {
                const data = await fetchShops();
                setShops(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getShops();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h2>Shop List</h2>
            <ul>
                {shops.map(shop => (
                    <li key={shop.id}>
                        <h3>{shop.name}</h3>
                        <p>{shop.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ShopList;