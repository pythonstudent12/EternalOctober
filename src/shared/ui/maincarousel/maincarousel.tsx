import React, { useEffect, useRef, useState } from 'react'
// import { Link } from 'react-router-dom'
import { setSelectedCard } from 'entities/cardData'
import { useAppDispatch } from 'shared/lib/store'
import { CardDetails } from 'widgets/cardDetails'

import pic1 from './img/pic1.jpg'
import pic2 from './img/pic2.jpg'
import pic3 from './img/pic3.jpg'
import pic4 from './img/pic4.jpg'
import pic5 from './img/pic5.jpg'

import './maincarousel.css'

type OptionalString = string | undefined

interface TarotCard {
    id: number
    symbol: string
    title: string
    number: string
    content: string
    backTitle: string
    backText: string
    foundLocation: string
    imageUrls?: string[]
    imageUrl?: OptionalString
    price?: OptionalString
}
export const MainCarousel: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState<number>(0)
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const [selectedCardData, setSelectedCardData] = useState<TarotCard | null>(
        null
    )
    const [isMobile, setIsMobile] = useState(false)
    const carouselRef = useRef<HTMLDivElement>(null)
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])
    const touchStartX = useRef<number>(0)
    const touchEndX = useRef<number>(0)

    const dispatch = useAppDispatch()

    // Проверка на мобильное устройство
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768)
        }
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    // Данные карт Таро
    const tarotCards: TarotCard[] = [
        // ... твои данные остаются без изменений
        {
            id: 0,
            symbol: '∅',
            title: 'ПОДСВЕЧНИК',
            number: 'I',
            content: `Мы не забудем это лето, правда. Тебе не стоит волноваться. Посмотри! Видишь? Оно осело в наших душах и никуда не денется. Теперь лето - в нас...`,
            backTitle: 'ПОДСВЕЧНИК',
            backText: `Материал подсвечника: жаропрочное стекло,
Материал свечи: соевый воск, пчелиный воск,
Украшения: пчелиный воск, парафин, стеарин,
Материал фитиля: дерево,
Вес свечи: 300 г,
Время горения: 8 часов`,
            foundLocation: 'Вечный октябрь',
            imageUrl: pic1,
            imageUrls: [pic1, pic2, pic3],
            price: 'Р100.35',
        },
        {
            id: 1,
            symbol: '∅',
            title: 'ТЫКВА',
            number: 'II',
            content:
                '"Found this in the chapel. Is this a real tarot card, though?"',
            backTitle: 'EYE OF NIGHT',
            backText: `Материал банки: металл
Материал свечи: пчелиный воск, парафин, стеарин
Материал фитиля: дерево
Украшение: цедра апельсина, красное стекло.
Парфюмерная композиция: цедра грейпфрута, грейпфрут, базилик, душистый перец.

Объем свечи: 45мл.
Время горения свечи: 2 часа`,
            foundLocation: 'Chapel',
            imageUrl: pic2,
            imageUrls: [pic3, pic4, pic5],
            price: 'Р300.30',
        },
        {
            id: 2,
            symbol: '∅',
            title: 'EYE OF NIGHT',
            number: 'III',
            content:
                '"Found this in the chapel. Is this a real tarot card, though?"',
            backTitle: 'EYE OF NIGHT',
            backText: `Материал свечи: пчелиный воск, парафин, стеарин
Материал фитиля: хлопок
Вес свечи: 200г
Высота: 8см.
Время горения: 4 часа

Парфюмерная композиция: сладкая тыква`,
            foundLocation: 'Chapel',
            imageUrl: pic3,
            imageUrls: [pic5, pic4, pic3],
            price: 'Р15.15',
        },
        {
            id: 3,
            symbol: '∅',
            title: 'ЯБЛОЧНЫЙ ТУМАН',
            number: 'IV',
            content:
                '"Found this in the chapel. Is this a real tarot card, though?"',
            backTitle: 'EYE OF NIGHT',
            backText: `Натуралистичный аромат красных и зеленых яблок - кислых и сладких, покрытых октябрьской изморосью. Это сладкий пирог с начинкой из таящих во рту яблок и яблочный бурбон из можжевеловой бочки, горькие прохладные садовые травы.

Состав: яблоко красное, яблоко медовое, яблоко зеленое, яблочный штрудель, яблоки и кленовый бурбон, джин, ягоды можжевельника, древесина можжевельника, эвкалипт, лист полыни.`,
            foundLocation: 'Яблочный туман',
            imageUrl: pic4,
            imageUrls: [pic2, pic3, pic5],
            price: 'Р50.35',
        },
        {
            id: 4,
            symbol: '∅',
            title: 'Королева ночи',
            number: 'V',
            content:
                '"Found this in the chapel. Is this a real tarot card, though?"',
            backTitle: 'Королева ночи',
            backText: ` В формате масляных духов 5 мл

Летящий сладкий тыквенный аромат с яркими нотами грейпфрута, ванильным подтоном и нежным акцентом кураги. Аромат-триумф для танцем в осеннем листопаде.
Состав: тыква, перечная тыква, тыквенные вафли, тыквенное латте, тыквенно-карамельный хруст, курага, ваниль, бурбонская ваниль, грейпфрут, грейпфрут Беллини, сливочный ирис, крем-брюле, Бейлиз.`,
            foundLocation: 'Сладость или гадость',
            imageUrl: pic5,
            imageUrls: [pic2, pic3, pic4],
            price: 'Р350.12',
        },
    ]

    const totalCards = tarotCards.length
    const theta = (2 * Math.PI) / totalCards
    const radius = isMobile ? 250 : 400

    // Расположение карт в 3D пространстве
    useEffect(() => {
        const arrangeCards = () => {
            cardsRef.current.forEach((card, index) => {
                if (card) {
                    const angle = theta * index
                    // Используем margin для центрирования вместо translate
                    card.style.transform = `rotateY(${angle}rad) translateZ(${radius}px)`
                    card.style.position = 'absolute'
                    card.style.left = '50%'
                    card.style.top = '50%'
                    card.style.marginLeft = `-${card.offsetWidth / 2}px`
                    card.style.marginTop = `-${card.offsetHeight / 2}px`
                }
            })

            if (carouselRef.current) {
                carouselRef.current.style.transform = `translateZ(-${radius}px) rotateY(${
                    -currentIndex * theta
                }rad)`
                carouselRef.current.style.position = 'relative'
                carouselRef.current.style.width = '100%'
                carouselRef.current.style.height = '100%'
            }
        }

        // Ждем загрузки карт
        setTimeout(arrangeCards, 100)

        window.addEventListener('resize', arrangeCards)
        return () => window.removeEventListener('resize', arrangeCards)
    }, [currentIndex, theta, radius])

    const handlePrev = () => {
        setCurrentIndex(
            (prevIndex) => (prevIndex - 1 + totalCards) % totalCards
        )
    }

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % totalCards)
    }

    // Обработка свайпов
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX
    }

    const handleTouchEnd = (e: React.TouchEvent) => {
        touchEndX.current = e.changedTouches[0].clientX
        const swipeDistance = touchEndX.current - touchStartX.current

        if (Math.abs(swipeDistance) > 50) {
            if (swipeDistance > 0) {
                handlePrev()
            } else {
                handleNext()
            }
        }
    }

    const handleCardClick = (index: number) => {
        const card = cardsRef.current[index]
        if (card) {
            card.classList.toggle('flipped')

            dispatch(setSelectedCard(tarotCards[index]))
        }
    }

    const openModal = (cardData: TarotCard) => {
        setSelectedCardData(cardData)
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setSelectedCardData(null)
    }

    return (
        <div className='tarot-page'>
            <div
                className='scene'
                onTouchStart={isMobile ? handleTouchStart : undefined}
                onTouchEnd={isMobile ? handleTouchEnd : undefined}>
                <div className='carousel' ref={carouselRef}>
                    {tarotCards.map((card, index) => (
                        <div
                            key={card.id}
                            className='card'
                            id={`card-${card.id}`}
                            data-index={index}
                            ref={(el) => {
                                cardsRef.current[index] = el
                            }}
                            onClick={() => handleCardClick(index)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    handleCardClick(index)
                                }
                            }}
                            role='button'
                            tabIndex={0}
                            aria-label={`Карта ${card.title}, номер ${card.number}`}>
                            <div className='card-inner'>
                                <div className='card-front'>
                                    <div className='card-symbol'>
                                        {card.symbol}
                                    </div>
                                    <div
                                        className='card-image'
                                        style={{
                                            backgroundImage: `url(${card.imageUrl})`,
                                        }}
                                    />
                                    <div className='card-title'>
                                        {card.title}
                                    </div>
                                    <div className='card-num'>
                                        {card.number}
                                    </div>
                                    <div className='card-content'>
                                        {card.content}
                                    </div>
                                </div>

                                <div className='card-back'>
                                    <div className='card-back-title'>
                                        {card.backTitle}
                                    </div>
                                    <div className='card-back-text'>
                                        {card.backText}
                                    </div>
                                    <div className='card-found-location'>
                                        Found: {card.foundLocation}
                                    </div>
                                    <button
                                        type='button'
                                        className='details-btn'
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            openModal(card)
                                        }}>
                                        ...More...
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className='controls'>
                <button type='button' className='prev-btn' onClick={handlePrev}>
                    ◀ Previous
                </button>
                <button type='button' className='next-btn' onClick={handleNext}>
                    Next ▶
                </button>
            </div>

            {/* Индикатор текущей карты (только на мобильных) */}
            {/* {isMobile && (
                <div className='carousel-indicator'>
                    {tarotCards.map((_, idx) => (
                        <div
                            key={idx}
                            className={`indicator-dot ${
                                idx === currentIndex ? 'active' : ''
                            }`}
                            onClick={() => setCurrentIndex(idx)}
                        />
                    ))}
                </div>
            )} */}

            {/* Модальное окно */}
            {isModalOpen && selectedCardData && (
                <div
                    className='popup-overlay'
                    onClick={closeModal}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            closeModal()
                        }
                    }}
                    role='button'
                    tabIndex={0}
                    aria-label='Закрыть'>
                    <CardDetails onClose={closeModal} />
                </div>
            )}

            <div className='fog' />
            <div className='static-effect' />
        </div>
    )
}
