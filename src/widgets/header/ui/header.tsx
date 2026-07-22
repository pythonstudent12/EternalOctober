import { useEffect, useState } from 'react'
import { InView } from 'react-intersection-observer'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { CartPreview } from 'entities/cart'
// import { Search } from 'features/search'
import Menu from 'shared/assets/icons/menu.svg?react'
import { CONTENT_NAVIGATION_MENU } from 'shared/consts'

import './header.scss'

export const Header = () => {
    const [isViewHeader, setIsViewHeader] = useState(true)
    const [isViewNavigationMenu, setIsViewNavigationMenu] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const navigate = useNavigate()

    // Проверяем размер экрана
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768)
        }
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    const onChangeViewHeader = (inView: boolean): void => {
        setIsViewHeader(inView)
    }

    const onToggleHideNavigationMenu = (): void => {
        setIsViewNavigationMenu((prevState) => !prevState)
    }

    const navigationContent = CONTENT_NAVIGATION_MENU.map((item) => (
        <li key={item.title} className='header__navigation-menu-item'>
            <NavLink
                to={item.link}
                end
                onClick={isMobile ? onToggleHideNavigationMenu : undefined}
                className={({ isActive }) =>
                    clsx(
                        'header__navigation-menu-link',
                        isActive && 'header__navigation-menu-link_active'
                    )
                }>
                {/* <span className='menu-icon'>
                    <svg viewBox='0 0 24 24' fill='none'>
                        <path
                            d='M3 12h18M3 6h18M3 18h18'
                            stroke='currentColor'
                            strokeWidth='1.5'
                        />
                    </svg>
                </span> */}
                {item.title}
            </NavLink>
        </li>
    ))

    return (
        <>
            {isMobile && (
                <InView
                    as='div'
                    onChange={(inView) => onChangeViewHeader(inView)}>
                    <header className='header _container'>
                        <div className='header__wrapper'>
                            <div className='header__left-group'>
                                <Link to='/'>
                                    <h2 className='header__title'>
                                        Eternal October
                                    </h2>
                                </Link>

                                {/* Кнопка меню только на мобильных */}
                                {isMobile && (
                                    <button
                                        type='button'
                                        onClick={onToggleHideNavigationMenu}
                                        aria-label='toggle view menu'
                                        className='header__menu-open-btn'>
                                        <Menu className='header__menu-icon' />
                                    </button>
                                )}
                            </div>

                            <div className='header__btn-wrapper'>
                                <CartPreview
                                    onClick={() => navigate('/cart')}
                                />
                            </div>
                        </div>

                        {/* <Search className='header__search' /> */}
                    </header>
                </InView>
            )}

            {/* Мобильное меню (выезжающее слева) */}
            {isMobile && (
                <nav
                    className={clsx(
                        'header__navigation-menu',
                        isViewNavigationMenu && 'menu-open'
                    )}>
                    <div
                        className='header__navigation-menu-backdrop'
                        onClick={onToggleHideNavigationMenu}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                onToggleHideNavigationMenu()
                            }
                        }}
                        role='button'
                        tabIndex={0}
                        aria-label='Закрыть меню'
                    />

                    <div
                        className={clsx(
                            'header__navigation-menu-wrapper',
                            !isViewNavigationMenu &&
                                'header__navigation-menu-wrapper_hide'
                        )}>
                        <button
                            type='button'
                            className='header__menu-close-btn'
                            onClick={onToggleHideNavigationMenu}
                            aria-label='Закрыть меню'>
                            <svg
                                viewBox='0 0 24 24'
                                fill='none'
                                aria-hidden='true'>
                                <path
                                    d='M18 6L6 18M6 6l12 12'
                                    stroke='currentColor'
                                    strokeWidth='2'
                                />
                            </svg>
                        </button>

                        <div className='header__navigation-menu-profile'>
                            <div className='profile-avatar'>
                                <svg viewBox='0 0 24 24' fill='none'>
                                    <circle
                                        cx='12'
                                        cy='8'
                                        r='4'
                                        stroke='currentColor'
                                        strokeWidth='1.5'
                                    />
                                    <path
                                        d='M5 20v-2a7 7 0 0 1 14 0v2'
                                        stroke='currentColor'
                                        strokeWidth='1.5'
                                    />
                                </svg>
                            </div>
                            <div className='profile-info'>
                                <p className='profile-name'>Гость</p>
                                {/* <Link
                                    to='/login'
                                    className='profile-link'
                                    onClick={onToggleHideNavigationMenu}>
                                    Войти
                                </Link> */}
                            </div>
                        </div>

                        <ul className='header__navigation-menu-list'>
                            {navigationContent}
                        </ul>
                    </div>
                </nav>
            )}

            {/* Десктопное меню (горизонтальное, как было раньше) */}
            {!isMobile && (
                <>
                    <InView
                        as='div'
                        onChange={(inView) => onChangeViewHeader(inView)}>
                        <header className='header _container'>
                            <div className='header__wrapper'>
                                <Link to='/'>
                                    <h2 className='header__title'>
                                        Eternal October
                                    </h2>
                                </Link>
                                {/* <Search className='header__search' /> */}
                                <div className='header__btn-wrapper'>
                                    <CartPreview
                                        onClick={() => navigate('/cart')}
                                    />
                                </div>

                                <button
                                    type='button'
                                    onClick={onToggleHideNavigationMenu}
                                    aria-label='toggle view menu'
                                    className='header__menu-open-btn'>
                                    <Menu className='header__menu-icon' />
                                </button>
                            </div>
                        </header>
                    </InView>
                    <nav
                        className={clsx(
                            'header__navigation-menu',
                            !isViewHeader && 'layout__navigation-menu_sticky'
                        )}>
                        <div
                            className={clsx(
                                'header__navigation-menu-wrapper',
                                !isViewNavigationMenu &&
                                    'header__navigation-menu-wrapper_hide',
                                '_container'
                            )}>
                            <ul className='header__navigation-menu-list'>
                                {navigationContent}
                            </ul>

                            <div className='header__navigation-menu-btn-wrapper'>
                                <CartPreview className='header__navigation-menu-button' />
                            </div>
                        </div>
                    </nav>
                </>
            )}
        </>
    )
}
