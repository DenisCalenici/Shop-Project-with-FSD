import React, { useState } from 'react';
import s from './productSpecs.module.css';

interface SimpleStarRatingProps {
    value: number;
    onChange: (value: number) => void;
    maxStars?: number;
    readOnly?: boolean;
    allowHalfStars?: boolean;
}

const SimpleStarRating: React.FC<SimpleStarRatingProps> = ({
    value,
    onChange,
    maxStars = 5,
    readOnly = false,
    allowHalfStars = false
}) => {
    const [hoverValue, setHoverValue] = useState<number>(0);

    const handleClick = (clickedValue: number) => {
        if (!readOnly) {
            onChange(clickedValue);
        }
    };

    const renderStars = () => {
        const stars = [];
        const displayValue = hoverValue || value;

        for (let i = 1; i <= maxStars; i++) {
            let starClass = s.star;

            if (i <= displayValue) {
                starClass += ` ${s.filled}`;
            } else if (allowHalfStars && i - 0.5 === displayValue) {
                starClass += ` ${s.half}`;
            }

            stars.push(
                <span
                    key={i}
                    className={starClass}
                    onClick={() => handleClick(i)}
                    onMouseEnter={() => !readOnly && setHoverValue(i)}
                    onMouseLeave={() => !readOnly && setHoverValue(0)}
                    style={{ cursor: readOnly ? 'default' : 'pointer' }}
                >
                    ★
                </span>
            );
        }

        return stars;
    };

    return (
        <div className={s.star_rating_form}>
            <div className={`${s.stars} ${readOnly ? s.read_only : ''}`}>
                {renderStars()}
            </div>
            <span className={s.rating_value}>{value.toFixed(1)}</span>
        </div>
    );
};
export default SimpleStarRating