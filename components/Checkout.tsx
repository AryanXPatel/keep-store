import React, { useState } from 'react';
import { CartItem } from '../types';
import { ArrowLeft, ArrowRight, Check, Package, CreditCard, MapPin, Truck } from 'lucide-react';

interface CheckoutProps {
    items: CartItem[];
    onBack: () => void;
    onComplete: (orderNumber: string) => void;
}

type Step = 'information' | 'shipping' | 'payment' | 'review';

const STEPS: Step[] = ['information', 'shipping', 'payment', 'review'];

export const Checkout: React.FC<CheckoutProps> = ({ items, onBack, onComplete }) => {
    const [currentStep, setCurrentStep] = useState<Step>('information');
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'United States',
        phone: '',
        shippingMethod: 'standard',
        cardNumber: '',
        cardExpiry: '',
        cardCvc: '',
        cardName: ''
    });

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = formData.shippingMethod === 'express' ? 15 : (subtotal >= 250 ? 0 : 9.99);
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const currentIndex = STEPS.indexOf(currentStep);

    const handleNext = () => {
        if (currentStep === 'review') {
            // Complete order
            const orderNumber = `KS-${Date.now().toString(36).toUpperCase()}`;
            onComplete(orderNumber);
        } else {
            setCurrentStep(STEPS[currentIndex + 1]);
        }
    };

    const handleBack = () => {
        if (currentIndex > 0) {
            setCurrentStep(STEPS[currentIndex - 1]);
        } else {
            onBack();
        }
    };

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="min-h-[calc(100vh-128px)] bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {currentIndex === 0 ? 'Back to Cart' : 'Back'}
                    </button>
                    <h1 className="font-display italic text-2xl font-bold">Keep</h1>
                    <div className="w-20"></div>
                </div>

                {/* Progress Steps */}
                <div className="flex items-center justify-center mb-12">
                    {STEPS.map((step, idx) => (
                        <React.Fragment key={step}>
                            <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${idx < currentIndex
                                        ? 'bg-green-500 text-white'
                                        : idx === currentIndex
                                            ? 'bg-black text-white'
                                            : 'bg-gray-200 text-gray-400'
                                    }`}>
                                    {idx < currentIndex ? <Check className="w-4 h-4" /> : idx + 1}
                                </div>
                                <span className={`text-xs uppercase tracking-wider hidden sm:block ${idx === currentIndex ? 'font-bold' : 'text-gray-400'
                                    }`}>
                                    {step}
                                </span>
                            </div>
                            {idx < STEPS.length - 1 && (
                                <div className={`w-12 h-px mx-2 ${idx < currentIndex ? 'bg-green-500' : 'bg-gray-200'}`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2 bg-white p-8 border border-gray-200">
                        {currentStep === 'information' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-medium flex items-center gap-2">
                                    <MapPin className="w-5 h-5" />
                                    Contact & Shipping
                                </h2>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={e => updateField('email', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        placeholder="your@email.com"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">First Name</label>
                                        <input
                                            type="text"
                                            value={formData.firstName}
                                            onChange={e => updateField('firstName', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Last Name</label>
                                        <input
                                            type="text"
                                            value={formData.lastName}
                                            onChange={e => updateField('lastName', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Address</label>
                                    <input
                                        type="text"
                                        value={formData.address}
                                        onChange={e => updateField('address', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        placeholder="Street address"
                                    />
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">City</label>
                                        <input
                                            type="text"
                                            value={formData.city}
                                            onChange={e => updateField('city', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Postal Code</label>
                                        <input
                                            type="text"
                                            value={formData.postalCode}
                                            onChange={e => updateField('postalCode', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Country</label>
                                        <select
                                            value={formData.country}
                                            onChange={e => updateField('country', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors bg-white"
                                        >
                                            <option>United States</option>
                                            <option>Canada</option>
                                            <option>United Kingdom</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={e => updateField('phone', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        )}

                        {currentStep === 'shipping' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-medium flex items-center gap-2">
                                    <Truck className="w-5 h-5" />
                                    Shipping Method
                                </h2>

                                <div className="space-y-3">
                                    <label className={`block p-4 border cursor-pointer transition-colors ${formData.shippingMethod === 'standard' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
                                        }`}>
                                        <input
                                            type="radio"
                                            name="shipping"
                                            value="standard"
                                            checked={formData.shippingMethod === 'standard'}
                                            onChange={e => updateField('shippingMethod', e.target.value)}
                                            className="sr-only"
                                        />
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="font-medium">Standard Shipping</p>
                                                <p className="text-sm text-gray-500">5-7 business days</p>
                                            </div>
                                            <span className="font-bold">{subtotal >= 250 ? 'FREE' : '$9.99'}</span>
                                        </div>
                                    </label>

                                    <label className={`block p-4 border cursor-pointer transition-colors ${formData.shippingMethod === 'express' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
                                        }`}>
                                        <input
                                            type="radio"
                                            name="shipping"
                                            value="express"
                                            checked={formData.shippingMethod === 'express'}
                                            onChange={e => updateField('shippingMethod', e.target.value)}
                                            className="sr-only"
                                        />
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="font-medium">Express Shipping</p>
                                                <p className="text-sm text-gray-500">2-3 business days</p>
                                            </div>
                                            <span className="font-bold">$15.00</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        )}

                        {currentStep === 'payment' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-medium flex items-center gap-2">
                                    <CreditCard className="w-5 h-5" />
                                    Payment
                                </h2>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Card Number</label>
                                    <input
                                        type="text"
                                        value={formData.cardNumber}
                                        onChange={e => updateField('cardNumber', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        placeholder="4242 4242 4242 4242"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Name on Card</label>
                                    <input
                                        type="text"
                                        value={formData.cardName}
                                        onChange={e => updateField('cardName', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Expiry</label>
                                        <input
                                            type="text"
                                            value={formData.cardExpiry}
                                            onChange={e => updateField('cardExpiry', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                            placeholder="MM/YY"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">CVC</label>
                                        <input
                                            type="text"
                                            value={formData.cardCvc}
                                            onChange={e => updateField('cardCvc', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                            placeholder="123"
                                        />
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-50 border border-gray-100 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                                        <Package className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <p className="text-xs text-gray-500">
                                        Your payment is secured with 256-bit SSL encryption
                                    </p>
                                </div>
                            </div>
                        )}

                        {currentStep === 'review' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-medium">Review Your Order</h2>

                                <div className="divide-y divide-gray-100">
                                    <div className="py-4">
                                        <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Contact</h3>
                                        <p className="text-sm">{formData.email}</p>
                                    </div>
                                    <div className="py-4">
                                        <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Ship to</h3>
                                        <p className="text-sm">{formData.firstName} {formData.lastName}</p>
                                        <p className="text-sm text-gray-500">{formData.address}, {formData.city} {formData.postalCode}</p>
                                    </div>
                                    <div className="py-4">
                                        <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Shipping Method</h3>
                                        <p className="text-sm">{formData.shippingMethod === 'express' ? 'Express (2-3 days)' : 'Standard (5-7 days)'}</p>
                                    </div>
                                    <div className="py-4">
                                        <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Payment</h3>
                                        <p className="text-sm">Card ending in {formData.cardNumber.slice(-4) || '****'}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Continue Button */}
                        <button
                            onClick={handleNext}
                            className="mt-8 w-full h-14 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors"
                        >
                            {currentStep === 'review' ? 'Place Order' : 'Continue'}
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="bg-white p-6 border border-gray-200 h-fit">
                        <h3 className="text-sm font-bold uppercase tracking-wider mb-6">Order Summary</h3>

                        <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                            {items.map(item => (
                                <div key={item.id} className="flex gap-3">
                                    <div className="w-16 h-16 bg-gray-50 border border-gray-100 relative">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-500 text-white text-[10px] rounded-full flex items-center justify-center">
                                            {item.quantity}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium truncate">{item.name}</p>
                                        <p className="text-xs text-gray-400">${item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-100 pt-4 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Shipping</span>
                                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Tax</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-100">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
