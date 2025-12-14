import s from "./productSpecs.module.css"

const Description = () => {
    return (
        <div className={s.container_description}>

            <div className={s.description_1}>
                <table className={s.description_table}>
                    <tbody className={s.description_tbody}>
                        <tr className={s.description_tr}>
                            <td className={s.description_td_1}>Память на количество карт</td>
                            <td className={s.description_td}>2033</td>
                        </tr>
                        <tr className={s.description_tr}>
                            <td className={s.description_td_1}>Приложение</td>
                            <td className={s.description_td}>Нет</td>
                        </tr>
                        <tr className={s.description_tr}>
                            <td className={s.description_td_1}>Материал</td>
                            <td className={s.description_td}>Сталь, силиконовые вставки</td>
                        </tr>
                        <tr className={s.description_tr}>
                            <td className={s.description_td_1}>Цвет</td>
                            <td className={s.description_td}>Черный, хром</td>
                        </tr>
                        <tr className={s.description_tr}>
                            <td className={s.description_td_1}>Питание</td>
                            <td className={s.description_td}>DC 6V, 4 AAA</td>
                        </tr>
                        <tr className={s.description_tr}>
                            <td className={s.description_td_1}>Разблокировка</td>
                            <td className={s.description_td}>Пин-код, карта или браслет Mifaire, ключ, приложение, отпечаток пальца</td>
                        </tr>
                    </tbody>
                </table></div>

            <div className={s.description_2}>
                 <table  className={s.description_table}>
                <tbody className={s.description_tbody}>
                    <tr className={s.description_tr}>
                        <td className={s.description_td_1}>Тип двери</td>
                        <td className={s.description_td}>Деревянная, металлическая</td>
                    </tr>
                    <tr className={s.description_tr}>
                        <td className={s.description_td_1}>Толщина двери</td>
                        <td className={s.description_td}>38-55 мм</td>
                    </tr>
                    <tr className={s.description_tr}>
                        <td className={s.description_td_1}>Размеры</td>
                        <td className={s.description_td}>302мм * 43мм * 22.55мм</td>
                    </tr>
                    <tr className={s.description_tr}>
                        <td className={s.description_td_1}>Вес</td>
                        <td className={s.description_td}>2.5 кг</td>
                    </tr>
                    <tr className={s.description_tr}>
                        <td className={s.description_td_1}>Комплектация</td>
                        <td className={s.description_td}>Без мартизы, с мартизой</td>
                    </tr>
                </tbody>
            </table></div>
        </div>


    );
};
export default Description