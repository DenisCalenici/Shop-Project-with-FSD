import { useState, useEffect } from 'react'
import s from './productSpecs.module.css'
import reply_button from '../../img/reply button.png'
import message from '../../img/message.png'
import SimpleStarRating from './SimpleStarRating'


interface ReviewState {
    rating: number;
    comment: string;
}

interface CheckoutFormProps {
    surname: string;
    name: string;
    email: string;
    delivery: string;
    payment: string;
    software: string;
    phone: string | null;
}

interface ProductData {
    id: number;

}

const Specifications = () => {

    const [review, setReview] = useState<ReviewState>({
        rating: 0,
        comment: ''
    });


    const [formState, setFormState] = useState<CheckoutFormProps>({
        surname: '',
        name: '',
        email: '',
        delivery: '',
        payment: '',
        software: '',
        phone: null,
    });


    const [loading, setLoading] = useState(false);
    const [product, setProduct] = useState<ProductData | null>(null);

    const handleRatingChange = (clickedValue: number) => {
        setReview(prev => ({
            ...prev,
            rating: clickedValue
        }));
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormState((prevState) => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = () => {
        console.log('data', formState);

        // console.log('cartItems', cartItems);
    };

    // Заглушка для fetchProductById
    const fetchProductById = async (id: number): Promise<ProductData | null> => {
        // Реализуйте получение данных продукта
        try {
            // Пример реализации:
            // const response = await fetch(`/api/products/${id}`);
            // const data = await response.json();
            // return data;
            return { id: id };
        } catch (error) {
            console.error('Error fetching product:', error);
            return null;
        }
    };

    // Эффект для загрузки данных
    useEffect(() => {
        const loadCheckoutForm = async () => {
            // id должен быть определен где-то в вашем компоненте
            // if (id) {
            //     setLoading(true);
            //     try {

        };

        loadCheckoutForm();
    }, []);


    const handleReviewSubmit = () => {

        console.log('Review submitted:', review);
    };

    return (
        <div>
            <div className={s.comments_section}>
                <div className={s.comment_container}>
                    <div className={s.comment}>
                        <div className={s.comment_header}>
                            <strong>Андрей Попенко</strong>
                            <span>20 августа, 2021</span>
                            <div>
                                <div className={s.star_rating}>
                                    <div className={s.stars}>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.half}`}>★</span>
                                    </div>
                                    <span className={s.rating_value}>4.5</span>
                                </div>
                            </div>
                        </div>
                        <div className={s.comment_body}>
                            Et feugiat eu scelerisque nulla mattis. At et enim dui mauris. Nisi, hendrerit dictum consequat tristique sed. Est ultrices etiam in lorem nulla a.Et feugiat eu scelerisque nulla mattis. At et enim dui mauris. Nisi
                        </div>
                        <div className={s.comment_footer}>
                            <button className={s.comment_footer_button}>
                                <img src={reply_button} alt="Ответить" />
                                Ответить
                            </button>
                            <span className={s.comment_footer_span}>
                                <img src={message} alt="Комментарии" />
                                1 комментарий
                            </span>
                        </div>
                    </div>
                    <div className={s.comment}>
                        <div className={s.comment_header}>
                            <strong>Андрей Попенко</strong>
                            <span>20 августа, 2021</span>
                            <div>
                                <div className={s.star_rating}>
                                    <div className={s.stars}>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.half}`}>★</span>
                                    </div>
                                    <span className={s.rating_value}>4.5</span>
                                </div>
                            </div>
                        </div>
                        <div className={s.comment_body}>
                            Et feugiat eu scelerisque nulla mattis. At et enim dui mauris. Nisi, hendrerit dictum consequat tristique sed. Est ultrices etiam in lorem nulla a.Et feugiat eu scelerisque nulla mattis. At et enim dui mauris. Nisi
                        </div>
                        <div className={s.comment_footer}>
                            <button className={s.comment_footer_button}>
                                <img src={reply_button} alt="Ответить" />
                                Ответить
                            </button>
                            <span className={s.comment_footer_span}>
                                <img src={message} alt="Комментарии" />
                                1 комментарий
                            </span>
                        </div>
                    </div>
                    <div className={s.comment}>
                        <div className={s.comment_header}>
                            <strong>Андрей Попенко</strong>
                            <span>20 августа, 2021</span>
                            <div>
                                <div className={s.star_rating}>
                                    <div className={s.stars}>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.filled}`}>★</span>
                                        <span className={`${s.star} ${s.half}`}>★</span>
                                    </div>
                                    <span className={s.rating_value}>4.5</span>
                                </div>
                            </div>
                        </div>
                        <div className={s.comment_body}>
                            Et feugiat eu scelerisque nulla mattis. At et enim dui mauris. Nisi, hendrerit dictum consequat tristique sed. Est ultrices etiam in lorem nulla a.Et feugiat eu scelerisque nulla mattis. At et enim dui mauris. Nisi
                        </div>
                        <div className={s.comment_footer}>
                            <button className={s.comment_footer_button}>
                                <img src={reply_button} alt="Ответить" />
                                Ответить
                            </button>
                            <span className={s.comment_footer_span}>
                                <img src={message} alt="Комментарии" />
                                1 комментарий
                            </span>
                        </div>
                    </div>
                </div>
                <div className={s.leave_a_review}>

                    <SimpleStarRating
                        value={review.rating}
                        onChange={handleRatingChange}
                    />



                    <form className={s.form_container}>

                        <div>
                            <h2 className={s.name_form}> Ваше Имя</h2>
                            <input
                                className={s.input_form}
                                type="text"
                                placeholder="Имя"
                                name='name'
                                value={formState.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <h2 className={s.name_form}> Ваш E-mail</h2>
                            <input
                                className={s.input_form}
                                type="email"
                                placeholder="example@mail.ru"
                                name='email'
                                value={formState.email}
                                onChange={handleChange}
                            />
                        </div>
                    </form>


                    <h1 className={s.name_form}>Ваш комментарий</h1>
                    <textarea
                        className={s.comment_input}
                        placeholder="Оставьте ваш отзыв..."
                        value={review.comment}
                        onChange={(e) => setReview(prev => ({ ...prev, comment: e.target.value }))}
                        rows={4}
                    />


                    <button
                        className={s.submit_review_button}
                        onClick={handleReviewSubmit}
                        disabled={!review.rating || !review.comment}
                    >
                        Оставить отзыв
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Specifications;