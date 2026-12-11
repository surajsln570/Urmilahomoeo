import { MessageCircle, Phone } from 'lucide-react'
import React from 'react'
import { FaWhatsapp } from "react-icons/fa6"
export default function ContactButtons() {
    return (
        <div className='fixed bottom-2 right-2 flex flex-col gap-2'>
            <a href='tel:+919695455228' className='bg-error rounded-full p-2 md:p-3 lg-p-4'>
                <Phone className='text-background' />
            </a>
            <a href='https://wa.me/919695455228' className='bg-success rounded-full p-2 md:p-3 lg-p-4'>
                <FaWhatsapp className="h-6 w-6 text-primary-foreground" />
            </a>
            <a href='sms:+919695455228' className='bg-info rounded-full p-2 md:p-3 lg-p-4'>
                <MessageCircle className='text-background' />
            </a>
        </div>
    )
}
