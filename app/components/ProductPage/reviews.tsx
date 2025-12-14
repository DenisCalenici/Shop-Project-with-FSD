import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { IProductCard } from '../Product/ProductCard.type';
import s from './productSpecs.module.css'

const API_BASE_URL = 'https://fakestoreapi.com';

const Reviews = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<IProductCard | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;

            try {
                setLoading(true);
                setError(null);

               
                const response = await fetch(`${API_BASE_URL}/products/${id}`);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                console.log('Данные с API:', data);

              
                setProduct(data as IProductCard);

            } catch (err) {
                setError(err instanceof Error ? err.message : 'Ошибка при загрузке товара');
                console.error('Ошибка загрузки товара:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    useEffect(() => {
        if (product) {
            console.log('Загружен товар:', product);
        }
    }, [product]);

    if (loading) {
        return (
            <div className={s.loading_container}>
                <div className={s.loading_spinner}></div>
                <div>Загрузка товара...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={s.error_container}>
                <div className={s.error_icon}>⚠️</div>
                <div>{error}</div>
                <button
                    className={s.retry_button}
                    onClick={() => window.location.reload()}
                >
                    Попробовать снова
                </button>
            </div>
        );
    }

    if (!product) {
        return (
            <div className={s.not_found_container}>
                <div>Товар не найден</div>
            </div>
        );
    }

    return (
        <div className={s.reviews_container}>
            <div className={s.reviews_body}>
                <div className={s.product_overview}>
                    <p className={s.reviews_p}>
                        <strong>{product.title}</strong> имеет роскошный глянцевый блеск, четкие линии, красивые формы – этот замок сразу заявляет о своем высоком статусе.
                        Изысканный черный цвет корпуса в обрамлении из золота мгновенно притягивает взгляды.
                        Функционален, удобен в работе и легок в уходе: для сохранения блеска достаточно лишь протереть поверхность салфеткой.
                    </p>

                    <p className={s.reviews_p}>Подходит для установки на деревянную/межкомнатную дверь.</p>

                    {product.description && (
                        <p className={s.reviews_p}>{product.description}</p>
                    )}
                </div>

                <div className={s.product_features}>
                    <h2 className={s.reviews_h3}>Преимущества умного замка от Golden Soft с приложением:</h2>

                    <div>
                        <input
                            type="checkbox"
                            value='1'
                            name='thefts'
                            checked
                            readOnly
                        />
                        <span className={s.reviews_p}> Минимизирует кражи среди персонала</span>
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            value='2'
                            name='safety'
                            checked
                            readOnly
                        />
                        <span className={s.reviews_p}> Сложно взломать, высокая надежность</span>
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            value='3'
                            name='electronic key'
                            checked
                            readOnly
                        />
                        <span className={s.reviews_p}> Можно отказаться от создания физических карт или ключей и <br /> высылать электронный ключ новым сотрудникам прямо на смартфон</span>
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            value='4'
                            name='statistics'
                            checked
                            readOnly
                        />
                        <span className={s.reviews_p}> Отслеживание статистики открытий с информацией о каждом открывавшем замок человеке</span>
                    </div>

            
                    {product.category && (
                        <div className={s.product_category}>
                            <strong>Категория:</strong> {product.category}
                        </div>
                    )}

                    {product.rating && (
                        <div className={s.product_rating}>
                            <strong>Рейтинг:</strong> {product.rating.rate} ({product.rating.count} оценок)
                        </div>
                    )}
                </div>

                <div className={s.product_setup}>
                    <p className={s.reviews_p}>
                        Каждый ключ записывается в память замка с уникальным токеном, что делает почти невозможным подделку цифрового ключа. Замки программируются с помощью Bluetooth-соединения с приложением на вашем устройстве или с помощью мастер-карты, которая переводит замок в режим программирования.
                        После получения ключа вы сможете выставить для себя уникальный пин-код или настроить отпечаток пальца прямо через приложение.
                        Также вы всегда можете выписывать карты или браслеты стандарта Mifare с помощью Энкодера в связке с приложением на ПК либо Android.
                    </p>
                </div>
            </div>
            <div className={s.reviews_body_img}>
                {product.image && (
                    <img
                        src={product.image}
                        alt={product.title}
                        className={s.product_image}
                        onError={(e) => {
                        
                            e.currentTarget.src = '/images/placeholder.jpg';
                        }}
                    />
                )}
            </div>
        </div>
    )
}

export default Reviews;