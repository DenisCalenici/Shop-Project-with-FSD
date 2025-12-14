
import React, { useState, useEffect } from 'react';
import s from '../welcome.module.css';
import type { IProductCard } from '~/components/Product/ProductCard.type';

interface ViewHistoryProps {
    isOpen: boolean;
    addToBasket: (product: IProductCard) => void;
}

const ViewHistory: React.FC<ViewHistoryProps> = ({ isOpen, addToBasket }) => {
    const [recommendedProducts, setRecommendedProducts] = useState<IProductCard[]>([]);
    const [loadingRecommended, setLoadingRecommended] = useState<boolean>(true);

    const getRandomProducts = (products: IProductCard[], count: number): IProductCard[] => {
        const shuffled = [...products].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };

    useEffect(() => {
        const fetchRecommendedProducts = async () => {
            try {
                setLoadingRecommended(true);
                const response = await fetch('https://fakestoreapi.com/products');

                if (!response.ok) {
                    throw new Error(`Ошибка при загрузке данных: ${response.status}`);
                }

                const data: IProductCard[] = await response.json();
                const randomProducts = getRandomProducts(data, 4);
                setRecommendedProducts(randomProducts);
            } catch (err) {
                console.error('Ошибка загрузки ранее просмотренного товара:', err);
            } finally {
                setLoadingRecommended(false);
            }
        };

        if (isOpen) {
            fetchRecommendedProducts();
        }
    }, [isOpen]);

    return (
        <div className={s.viewing_history}>

            <div className={s.viewing_history_body}>
                <div className={s.viewing_history_text}>
                    Вы недавно просмотрели
                </div>
            </div>
            <div className={s.additional_product_list}>
                {loadingRecommended ? (
                    <div className={s.loading}>Загрузка просмотренных товаров...</div>
                ) : (
                    <div className={s.basket_product_list}>
                        {recommendedProducts.map(product => (
                            <div key={product.id} className={s.recommended_product_card}>
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className={s.recommended_product_image}
                                />
                                <h4 className={s.recommended_product_title}>{product.title}</h4>
                                <p className={s.recommended_product_price}>${product.price}</p>
                                <button
                                    className={s.recommended_add_button}
                                    onClick={() => addToBasket(product)}
                                >
                                    Добавить
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewHistory;