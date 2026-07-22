import {
    createHashRouter,
    createRoutesFromElements,
    Link,
    Route,
    RouterProvider,
} from 'react-router-dom'
import { Layout } from 'app/layout'
import clsx from 'clsx'
import { selectBookDescriptionBook } from 'entities/book/bookDescripton'
import { useTheme } from 'entities/theme'
import { OrderForm } from 'features/orderForm/ui/orderForm'
import { BookDescription } from 'pages/bookDescription'
import { Cart } from 'pages/cart'
import { Categories } from 'pages/categories'
import { Category } from 'pages/category'
import { CollectionsPage } from 'pages/collectionsPage'
// import { HomePage } from 'pages/homePage'
import { MainPage } from 'pages/mainPage'
import { PrivacyPolicy } from 'pages/privatePolicy/ui/privacyPolicy'
import { SearchResults } from 'pages/searchResults'
import { CATEGORIES } from 'shared/consts'
import { useAppSelector } from 'shared/lib/store'
import { Fallback } from 'shared/ui/fallback'
import { MainCarousel } from 'shared/ui/maincarousel'
import { CardDetails } from 'widgets/cardDetails'

import '../styles/index.scss'
// import { CollectionsPage } from 'pages/collectionsPage'

const getCategoryNameByLink = (link?: string): string | undefined => {
    for (const values of Object.values(CATEGORIES)) {
        const findEl = values.find((item) => item.link === link)

        if (findEl) {
            return findEl.title
        }
    }
    return undefined
}

interface IParamsDynamicPath {
    pathname: string
    params?: { categoryId: string; bookId: string }
    data?: string
}

export const AppRouter = () => {
    const { theme } = useTheme()
    const book = useAppSelector(selectBookDescriptionBook)

    const getDynamicPathForCategory = ({
        pathname,
        params,
    }: IParamsDynamicPath): JSX.Element => {
        return (
            <Link to={pathname}>
                {getCategoryNameByLink(params?.categoryId) ??
                    params?.categoryId}
            </Link>
        )
    }

    const getDynamicPathForBook = ({
        pathname,
        data,
    }: IParamsDynamicPath): JSX.Element => <Link to={pathname}>{data}</Link>

    const routers = createRoutesFromElements(
        <>
            {/* Главная страница БЕЗ Layout */}
            <Route
                path='/'
                element={<MainPage />}
                errorElement={<Fallback />}
            />

            {/* Все внутренние страницы С Layout */}
            <Route
                path='/'
                element={<Layout />}
                handle={{ crumb: <Link to='/'>Home</Link> }}
                errorElement={<Fallback />}>
                {/* Основная страница с книгами (вместо главной) */}
                {/* <Route index element={<MainPage />} />{' '} */}
                {/* MainPage как главная */}
                <Route
                    path='main'
                    //   {/* Основная страница с книгами (вместо главной), можно менять */}
                    element={<CollectionsPage />}
                    handle={{ crumb: <Link to='/main'>Main</Link> }}
                />
                <Route
                    path='books'
                    handle={{ crumb: <Link to='/books'>Books</Link> }}>
                    <Route index element={<Categories />} />
                    <Route
                        path=':categoryId'
                        element={<Category />}
                        handle={{ crumb: getDynamicPathForCategory }}
                    />
                    <Route
                        path='description/:bookId'
                        element={<BookDescription />}
                        loader={() => book.title}
                        handle={{ crumb: getDynamicPathForBook }}
                    />
                </Route>
                <Route
                    path='privacy'
                    element={<PrivacyPolicy />}
                    handle={{ crumb: <Link to='/privacy'>Privacy</Link> }}
                />
                {/* <Route
                    path='mainPage'
                    handle={{ crumb: <Link to='/mainPage'>MainPage</Link> }}>
                    <Route index element={<MainPage />} /> */}
                <Route path='mainCarousel'>
                    <Route index element={<MainCarousel />} />
                    <Route path='cardDetails' element={<CardDetails />} />
                </Route>
                <Route path='collectionsPage'>
                    <Route index element={<CollectionsPage />} />
                </Route>
                {/* </Route> */}
                <Route
                    path='cart'
                    handle={{ crumb: <Link to='/cart'>Cart</Link> }}>
                    <Route index element={<Cart />} />
                    <Route
                        path='order'
                        element={<OrderForm />}
                        handle={{ crumb: <Link to='/cart/order'>Order</Link> }}
                    />
                </Route>
                <Route path='search/:searchLine' element={<SearchResults />} />
            </Route>
        </>
    )

    const router = createHashRouter(routers, {})

    return (
        <div className={clsx('app', theme)}>
            <RouterProvider router={router} />
        </div>
    )
}
