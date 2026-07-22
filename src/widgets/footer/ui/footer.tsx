import clsx from 'clsx'
import Telegram from 'shared/assets/icons/telegram.svg?react'

import './footer.scss'

export const Footer = ({ className }: { className?: string }) => {
    return (
        <div className={clsx('footer', className)}>
            <div className='footer__wrapper _container'>
                <div className='footer__col'>
                    <h5 className='footer__header'>Contact us</h5>
                    <ul className='footer__list'>
                        <li>
                            <Telegram />
                            <a
                                href='https://t.me/bestwitchdiary'
                                target='_blank'
                                rel='noreferrer'>
                                Telegram
                            </a>
                        </li>
                        <li> Copyright Bestiarium 2026</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
