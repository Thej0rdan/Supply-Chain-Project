'use client'
import React, { useEffect } from "react";
import { useAppContext } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { assets } from "@/assets/assets";

const CheckoutSuccess = () => {
  const { router } = useAppContext();


return (
    <>
        <Navbar />
        <div className="min-h-[80vh] flex items-center justify-center px-6 md:px-16 lg:px-32">
            <div className="max-w-md w-full text-center">
                <div className="mb-8">
                    <Image
                        src={assets.success_icon || "/images/success-icon.png"}
                        alt="Success"
                        width={80}
                        height={80}
                        className="mx-auto"
                    />
                </div>
                <h1 className="text-2xl md:text-3xl text-gray-800 font-medium mb-4">
                    Order Placed Successfully!
                </h1>
                <p className="text-gray-600 mb-8">
                    Thank you for your purchase. Your order has been confirmed and will be shipped soon.
                </p>
                <button
                    onClick={() => router.push('/track-order')}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Track Order Location
                </button>
            </div>
        </div>
    </>
);
};

export default CheckoutSuccess;