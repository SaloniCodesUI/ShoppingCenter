import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchShopDetails } from '../services/api';

const ShopDetail = () => {
    const { shopId } = useParams();
    const [shop, setShop] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getShopDetails = async () => {
            try {
                const data = await fetchShopDetails(shopId);
                setShop(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getShopDetails();
    }, [shopId]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            {shop ? (
                <>
                    <h1>{shop.name}</h1>
                    <p>{shop.description}</p>
                    <p>Location: {shop.location}</p>
                    <p>Contact: {shop.contact}</p>
                </>
            ) : (
                <div>Shop not found</div>
            )}
        </div>
    );
};

export default ShopDetail;