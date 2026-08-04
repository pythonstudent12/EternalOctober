import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import Pumkins from './pumkins.jpg'

import './mainPage.css'

export const MainPage = () => {
    useEffect(() => {
        if (window.innerWidth >= 769) {
            const originalOverflow = document.body.style.overflow
            document.body.style.overflow = 'hidden'

            return () => {
                document.body.style.overflow = originalOverflow
            }
        }
        return () => {} // Пустая функция, если условие не выполняется
    }, [])

    useEffect(() => {
        // Проверяем, что это мобильное устройство
        const isMobile = window.innerWidth <= 768

        if (isMobile) {
            // Сохраняем текущее состояние overflow
            const originalOverflow = document.body.style.overflow
            const originalHeight = document.body.style.height
            const originalPosition = document.body.style.position

            // Отключаем скролл только для этой страницы
            document.body.style.overflow = 'hidden'
            document.body.style.height = '100%'
            document.body.style.position = 'fixed'
            document.documentElement.style.overflow = 'hidden'
            document.documentElement.style.height = '100%'

            return () => {
                // Восстанавливаем скролл при уходе со страницы
                document.body.style.overflow = originalOverflow
                document.body.style.height = originalHeight
                document.body.style.position = originalPosition
                document.documentElement.style.overflow = ''
                document.documentElement.style.height = ''
            }
        }

        return () => {} // Пустая функция, если условие не выполняется
    }, [])
    return (
        <div className='ficha saoirse'>
            <div className='bigcover'>
                <br />
                <img src={Pumkins} alt='Описание изображения' />
                <br />
                <div className='bcbox bcbox1' />
                <div className='bcbox bcbox2' />
                <br />
                <div className='textcont'>
                    <br />
                    <em className='game-icon game-icon-fairy-wings' />
                    <br />
                    <Link to='main' className='link-main'>
                        Bestiarium
                    </Link>
                    <br />
                    <span>• • •</span>
                    <br />
                    <div className='normaltext'>
                        <br />
                        {/* <Link style={{ display: 'contents' }} to='main'>
                            <i>Галерея Артефактов</i>
                        </Link> */}

                        <br />
                        <strong>
                            Вечный
                            <br />
                            <br />
                            Октябрь
                        </strong>
                        <br />
                        {/* <Link style={{ display: 'contents' }} to='main'>
                            <i>Parfum</i>
                        </Link> */}

                        <br />
                    </div>
                    <br />
                    <span>• • •</span>

                    <Link to='main' className='link-main-lower'>
                        Галерея артефактов
                    </Link>
                </div>
                <br />
                <div className='bcbox bcbox3' />
                <div className='bcbox bcbox4' />
                <br />
            </div>
        </div>
    )
}
