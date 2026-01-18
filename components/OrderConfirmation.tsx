import React from 'react';
import { Check, Package, ArrowRight } from 'lucide-react';

interface OrderConfirmationProps {
    orderNumber: string;
    onContinueShopping: () => void;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
    orderNumber,
    onContinueShopping
}) => {
    return (
        <div className="min-h-[calc(100vh-128px)] bg-gray-50 flex items-center justify-center p-8">
            <div className="max-w-md w-full text-center">
                {/* Success Icon */}
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Check className="w-10 h-10 text-white" strokeWidth={3} />
                </div>

                <h1 className="text-3xl font-medium mb-4">Thank You!</h1>
                <p className="text-gray-600 mb-2">Your order has been placed successfully.</p>

                {/* Order Number */}
                <div className="bg-white border border-gray-200 p-4 my-8">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Order Number</p>
                    <p className="text-xl font-bold font-mono">{orderNumber}</p>
                </div>

                <p className="text-sm text-gray-500 mb-8">
                    We've sent a confirmation email with your order details and tracking information.
                </p>

                {/* Delivery Estimate */}
                <div className="flex items-center justify-center gap-3 p-4 bg-white border border-gray-200 mb-8">
                    <Package className="w-5 h-5 text-gray-400" />
                    <div className="text-left">
                        <p className="text-sm font-medium">Estimated Delivery</p>
                        <p className="text-xs text-gray-500">5-7 business days</p>
                    </div>
                </div>

                {/* Actions */}
                <button
                    onClick={onContinueShopping}
                    className="w-full h-14 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors"
                >
                    Continue Shopping
                    <ArrowRight className="w-4 h-4" />
                </button>

                <button
                    className="mt-4 text-sm text-gray-500 hover:text-black transition-colors underline"
                >
                    View Order Details
                </button>
            </div>
        </div>
    );
};
