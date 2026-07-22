import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { selectSelectedCard } from 'entities/cardData'
import { AddToCart } from 'features/cart'
import { useAppSelector } from 'shared/lib/store'

import './cardDetails.css'

interface CardDetailProps {
    onClose?: () => void
}

// добавить карусель с фотками, безразмерну
// товары сместить вниз!

export const CardDetails: React.FC<CardDetailProps> = ({ onClose }) => {
    const [isOpen, setIsOpen] = useState(true)
    const modalRef = useRef<HTMLDivElement>(null)
    const location = useLocation()
    const selectedCard = useAppSelector(selectSelectedCard)
    const {
        title,
        number,
        backText,
        price,
        url,
        id,
        imageUrls,
        imageUrl,
        foundLocation,
    } = selectedCard
    // 1. Предположим, что в selectedCard появился массив imageUrls

    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const [zoomData, setZoomData] = useState({
        isZoomed: false,
        position: { x: 50, y: 50 }, // Начальная позиция - центр
        cursor: { x: 0, y: 0 }, // Позиция курсора для индикатора
    })
    const imageContainerRef = useRef<HTMLDivElement>(null)
    const imageRef = useRef<HTMLImageElement>(null)

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!imageContainerRef.current || !zoomData.isZoomed) return

        const container = imageContainerRef.current
        const { left, top, width, height } = container.getBoundingClientRect()

        // Координаты курсора относительно контейнера (в пикселях)
        const cursorX = e.clientX - left
        const cursorY = e.clientY - top

        // Процентные координаты для transform-origin (0-100%)
        const originX = Math.max(0, Math.min(100, (cursorX / width) * 100))
        const originY = Math.max(0, Math.min(100, (cursorY / height) * 100))

        // Процентные координаты для позиции индикатора (0-100%)
        const indicatorX = (cursorX / width) * 100
        const indicatorY = (cursorY / height) * 100

        setZoomData((prev) => ({
            ...prev,
            position: { x: originX, y: originY },
            cursor: { x: indicatorX, y: indicatorY },
        }))
    }

    const handleMouseEnter = () => {
        setZoomData((prev) => ({ ...prev, isZoomed: true }))
    }

    const handleMouseLeave = () => {
        setZoomData((prev) => ({ ...prev, isZoomed: false }))
    }

    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === imageUrls.length - 1 ? 0 : prev + 1
        )
    }

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? imageUrls.length - 1 : prev - 1
        )
    }

    useEffect(() => {
        if (!isOpen) {
            onClose?.()
        }
    }, [isOpen, onClose])

    useEffect(() => {
        const handleOutsideClick = (e: MouseEvent) => {
            if (e.target === modalRef.current) {
                setIsOpen(false)
            }
        }

        if (isOpen) {
            const modal = modalRef.current
            modal?.addEventListener('click', handleOutsideClick)
            return () => {
                modal?.removeEventListener('click', handleOutsideClick)
            }
        }

        return undefined // Явно возвращаем undefined когда isOpen === false
    }, [isOpen])

    if (!isOpen) return null

    return (
        <div className='modal-overlay' ref={modalRef}>
            <div className='cardP'>
                <button
                    type='button'
                    className='close-btn'
                    onClick={() => setIsOpen(false)}>
                    &times;
                </button>

                {/* Карусель изображений */}
                <div className='card-image-carousel'>
                    {/* КОНТЕЙНЕР ДЛЯ ОСНОВНОГО ИЗОБРАЖЕНИЯ */}
                    <div className='main-image-container'>
                        <div
                            className='carousel-container'
                            ref={imageContainerRef}
                            onMouseMove={handleMouseMove}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}>
                            {/* Контейнер с эффектом лупы */}
                            <div
                                className={`image-zoom-wrapper ${
                                    zoomData.isZoomed ? 'zoomed' : ''
                                }`}>
                                {/* Основное изображение */}
                                <img
                                    ref={imageRef}
                                    src={imageUrls[currentImageIndex]}
                                    alt={`${title} - изображение ${
                                        currentImageIndex + 1
                                    }`}
                                    className='card-detail-image'
                                    style={{
                                        transformOrigin: `${zoomData.position.x}% ${zoomData.position.y}%`,
                                    }}
                                />

                                {/* Полупрозрачная маска при увеличении */}
                                {zoomData.isZoomed && (
                                    <div className='zoom-overlay'>
                                        {/* Индикатор области лупы */}
                                        <div
                                            className='zoom-lens'
                                            style={{
                                                left: `${zoomData.cursor.x}%`,
                                                top: `${zoomData.cursor.y}%`,
                                            }}>
                                            <div className='lens-center' />
                                        </div>

                                        {/* Подсказка в углу */}
                                        <div className='zoom-hint'>
                                            <span className='hint-icon'>
                                                🔍
                                            </span>
                                            <span className='hint-text'>
                                                Перемещайте курсор
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Кнопки навигации (если изображений больше одного) */}
                        {imageUrls.length > 1 && (
                            <>
                                <button
                                    type='button'
                                    className='carousel-btn carousel-prev'
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        prevImage()
                                    }}>
                                    ‹
                                </button>
                                <button
                                    type='button'
                                    className='carousel-btn carousel-next'
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        nextImage()
                                    }}>
                                    ›
                                </button>

                                {/* Индикатор */}
                                <div className='carousel-indicator'>
                                    {currentImageIndex + 1} / {imageUrls.length}
                                </div>
                            </>
                        )}
                    </div>

                    {/* КОНТЕЙНЕР ДЛЯ МИНИАТЮР (ОТДЕЛЬНО СНИЗУ) */}
                    {imageUrls.length > 1 && (
                        <div className='thumbnails-container'>
                            <div className='carousel-thumbnails'>
                                {imageUrls.map((img: string, index: number) => (
                                    <img
                                        key={index}
                                        src={img}
                                        alt={`${title} миниатюра ${index + 1}`}
                                        className={`thumbnail ${
                                            index === currentImageIndex
                                                ? 'active'
                                                : ''
                                        }`}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setCurrentImageIndex(index)
                                        }}
                                        onKeyDown={(e) => {
                                            if (
                                                e.key === 'Enter' ||
                                                e.key === ' '
                                            ) {
                                                e.preventDefault()
                                                setCurrentImageIndex(index)
                                            }
                                        }}
                                        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role
                                        role='button'
                                        tabIndex={0}
                                        aria-label={`Перейти к изображению ${
                                            index + 1
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                {/* Блок с информацией о товаре */}
                <div className='card-info-container'>
                    {/* Название и номер карты */}
                    <div className='card-title-section'>
                        <h1 className='card-detail-title'>{title}</h1>
                        <span className='card-detail-number'>
                            Card #{number}
                        </span>
                    </div>

                    {/* Описание карты */}
                    <div className='card-description-section'>
                        <h3 className='section-heading'>Описание</h3>
                        <p className='card-detail-description'>{backText}</p>
                    </div>

                    {/* Дополнительная информация */}
                    <div className='card-meta-section'>
                        <div className='meta-item'>
                            <span className='meta-label'>
                                Card ID:&nbsp;&nbsp;&nbsp;{' '}
                            </span>
                            <span className='meta-value'>{id}</span>
                        </div>
                        <div className='meta-item'>
                            <span className='meta-label'>
                                Коллекция:&nbsp;&nbsp;&nbsp;{' '}
                            </span>
                            <span className='meta-value'>{foundLocation}</span>
                        </div>
                    </div>

                    {/* Цена и кнопка добавления в корзину */}
                    <div className='card-purchase-section'>
                        <div className='price-section'>
                            <span className='price-label'>Цена:</span>
                            <span className='card-detail-price'>
                                {price || '$35.99'}
                            </span>
                        </div>

                        {onClose && (
                            <AddToCart
                                bookInfo={{
                                    isbn13: number,
                                    image: imageUrl,
                                    title,
                                    quantity: 1,
                                    price: price || '$35.99',
                                    url: url || location.pathname,
                                }}
                                onClose={onClose}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
