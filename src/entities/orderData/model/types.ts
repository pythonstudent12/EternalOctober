export interface IOrderItem {
    delivery: string // 'courier' | 'post' | 'pickup' | ''
    deliveryDetails: {
        courier: {
            firstName: string
            lastName: string
            phone: string
            middleName?: string
            index: string
            address: string
        }
        post: {
            firstName: string
            lastName: string
            phone: string
            middleName?: string
            index: string
            address: string
        }
        pickup: {
            firstName: string
            lastName: string
            phone: string
            middleName?: string
            index: string
            address: string
        }
    }
}
