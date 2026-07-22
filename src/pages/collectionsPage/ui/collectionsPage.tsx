import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import './collectionsPage.css'

interface Product {
    id: number
    name: string
    price: number
    imageFront: string
    imageBack: string
}

const productsData: Product[] = [
    {
        id: 1,
        name: 'Коллекция яды',
        price: 130,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/2/22/King_of_spades2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/2/22/King_of_spades2.svg',
    },
    {
        id: 2,
        name: 'Коллекция Король и шут',
        price: 185,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/7/7b/Jack_of_clubs2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/7/7b/Jack_of_clubs2.svg',
    },
    {
        id: 3,
        name: 'Коллекция Лавкрафт',
        price: 150,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/f/f6/Queen_of_hearts2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/f/f6/Queen_of_hearts2.svg',
    },
    {
        id: 4,
        name: 'Коллекция Гарри Поттер',
        price: 180,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/2/22/King_of_spades2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/2/22/King_of_spades2.svg',
    },
    {
        id: 5,
        name: 'Колллекция Баба Яга',
        price: 150,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/7/7b/Jack_of_clubs2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/7/7b/Jack_of_clubs2.svg',
    },
    {
        id: 6,
        name: 'Коллекция Боги Египта',
        price: 150,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/f/f6/Queen_of_hearts2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/f/f6/Queen_of_hearts2.svg',
    },
    {
        id: 7,
        name: 'Коллекция Персефона',
        price: 180,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/2/22/King_of_spades2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/2/22/King_of_spades2.svg',
    },
    {
        id: 8,
        name: 'Коллекция Вальгалла',
        price: 150,
        imageFront:
            'https://upload.wikimedia.org/wikipedia/commons/7/7b/Jack_of_clubs2.svg',
        imageBack:
            'https://upload.wikimedia.org/wikipedia/commons/7/7b/Jack_of_clubs2.svg',
    },
]

export const CollectionsPage: React.FC = () => {
    const [hoveredId, setHoveredId] = useState<number | null>(null)
    // const navigate = useNavigate()

    // const handleCardClick = (product: Product) => {
    //     // console.log('Клик по карте:', product.name) // Проверяем, что клик срабатывает
    //     // Переход на главную страницу
    //     navigate('/mainCarousel', { state: { selectedCollection: product } })
    // }
    return (
        <div className='products-grid'>
            <ul>
                {productsData.map((product) => {
                    const isHovered = hoveredId === product.id

                    return (
                        <Link
                            key={product.id}
                            to='/mainCarousel'
                            state={{ selectedCollection: product }}
                            style={{
                                textDecoration: 'none',
                                color: 'inherit',
                            }}>
                            <li
                                key={product.id}
                                onMouseEnter={() => setHoveredId(product.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className={isHovered ? 'hovered' : ''}>
                                <div
                                    className='details'
                                    style={{
                                        backgroundImage: `url(${product.imageFront})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'no-repeat',
                                    }}>
                                    <h2>{product.name}</h2>
                                </div>
                            </li>
                        </Link>
                    )
                })}
            </ul>
        </div>
    )
}
