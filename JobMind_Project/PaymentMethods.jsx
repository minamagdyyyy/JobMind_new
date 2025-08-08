import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  CreditCard, 
  Smartphone, 
  Building, 
  Shield, 
  CheckCircle,
  Lock,
  Star,
  Zap,
  Globe
} from 'lucide-react';

const PaymentMethods = ({ language }) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const translations = {
    en: {
      title: 'Payment Methods',
      subtitle: 'Choose your preferred payment method',
      selectPlan: 'Select Plan',
      monthly: 'Monthly Plan',
      yearly: 'Yearly Plan',
      paymentMethod: 'Payment Method',
      cardNumber: 'Card Number',
      expiryDate: 'Expiry Date',
      cvv: 'CVV',
      cardholderName: 'Cardholder Name',
      phoneNumber: 'Phone Number',
      payNow: 'Pay Now',
      processing: 'Processing Payment...',
      success: 'Payment Successful!',
      secure: 'Secure Payment',
      encrypted: '256-bit SSL Encrypted',
      instantActivation: 'Instant Activation',
      moneyBack: '30-day Money Back Guarantee',
      visa: 'Visa/Mastercard',
      vodafone: 'Vodafone Cash',
      fawry: 'Fawry',
      paypal: 'PayPal',
      bankTransfer: 'Bank Transfer'
    },
    ar: {
      title: 'طرق الدفع',
      subtitle: 'اختر طريقة الدفع المفضلة لديك',
      selectPlan: 'اختر الخطة',
      monthly: 'الخطة الشهرية',
      yearly: 'الخطة السنوية',
      paymentMethod: 'طريقة الدفع',
      cardNumber: 'رقم البطاقة',
      expiryDate: 'تاريخ الانتهاء',
      cvv: 'رمز الأمان',
      cardholderName: 'اسم حامل البطاقة',
      phoneNumber: 'رقم الهاتف',
      payNow: 'ادفع الآن',
      processing: 'جاري معالجة الدفع...',
      success: 'تم الدفع بنجاح!',
      secure: 'دفع آمن',
      encrypted: 'مشفر بـ SSL 256-bit',
      instantActivation: 'تفعيل فوري',
      moneyBack: 'ضمان استرداد المال لمدة 30 يوم',
      visa: 'فيزا/ماستركارد',
      vodafone: 'فودافون كاش',
      fawry: 'فوري',
      paypal: 'باي بال',
      bankTransfer: 'تحويل بنكي'
    }
  };

  const t = translations[language];

  const plans = {
    monthly: {
      name: t.monthly,
      price: 99,
      currency: 'EGP',
      period: 'month'
    },
    yearly: {
      name: t.yearly,
      price: 899,
      currency: 'EGP',
      period: 'year',
      savings: '25%'
    }
  };

  const paymentMethods = [
    {
      id: 'visa',
      name: t.visa,
      icon: CreditCard,
      color: 'bg-blue-500',
      description: 'Pay with Visa or Mastercard',
      popular: true,
      fields: ['cardNumber', 'expiryDate', 'cvv', 'cardholderName']
    },
    {
      id: 'vodafone',
      name: t.vodafone,
      icon: Smartphone,
      color: 'bg-red-500',
      description: 'Pay with Vodafone Cash wallet',
      popular: true,
      fields: ['phoneNumber']
    },
    {
      id: 'fawry',
      name: t.fawry,
      icon: Building,
      color: 'bg-orange-500',
      description: 'Pay at Fawry locations or online',
      fields: ['phoneNumber']
    },
    {
      id: 'paypal',
      name: t.paypal,
      icon: Globe,
      color: 'bg-blue-600',
      description: 'Pay with your PayPal account',
      fields: []
    }
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      const paymentData = {
        amount: plans[selectedPlan].price,
        plan: selectedPlan,
        payment_method: selectedMethod.id,
        email: 'user@example.com', // Get from user context
        first_name: 'User',
        last_name: 'Name',
        phone: '+201234567890'
      };
      
      const response = await fetch('/api/payment/process-payment', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          payment_method: selectedMethod.id,
          payment_data: paymentData
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        if (result.payment_url) {
          // Redirect to payment gateway
          window.location.href = result.payment_url;
        } else {
          // Payment processed successfully
          setPaymentSuccess(true);
        }
      } else {
        alert(`Payment failed: ${result.error}`);
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Network error during payment processing');
    } finally {
      setIsProcessing(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t.success}</h1>
          <p className="text-gray-600 mb-8">
            Your subscription has been activated successfully. You now have access to all premium features.
          </p>
          <Button 
            onClick={() => window.location.href = '/dashboard'}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Plan Selection */}
        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>{t.selectPlan}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(plans).map(([key, plan]) => (
                <div
                  key={key}
                  onClick={() => setSelectedPlan(key)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    selectedPlan === key 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                      <p className="text-2xl font-bold text-blue-600">
                        {plan.price} {plan.currency}
                        <span className="text-sm text-gray-500">/{plan.period}</span>
                      </p>
                    </div>
                    {plan.savings && (
                      <Badge className="bg-green-100 text-green-800">
                        Save {plan.savings}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle>{t.paymentMethod}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethod(method)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      selectedMethod?.id === method.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 ${method.color} rounded-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-900">{method.name}</h3>
                          {method.popular && (
                            <Badge variant="secondary" className="text-xs">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{method.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Payment Form */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lock className="w-5 h-5 text-green-500" />
                <span>{t.secure}</span>
              </CardTitle>
              <CardDescription>{t.encrypted}</CardDescription>
            </CardHeader>
            <CardContent>
              {selectedMethod ? (
                <div className="space-y-6">
                  {/* Payment Form Fields */}
                  <div className="space-y-4">
                    {selectedMethod.fields.includes('cardNumber') && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.cardNumber}
                        </label>
                        <Input 
                          placeholder="1234 5678 9012 3456"
                          className="h-12"
                        />
                      </div>
                    )}

                    {selectedMethod.fields.includes('expiryDate') && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.expiryDate}
                          </label>
                          <Input 
                            placeholder="MM/YY"
                            className="h-12"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.cvv}
                          </label>
                          <Input 
                            placeholder="123"
                            className="h-12"
                          />
                        </div>
                      </div>
                    )}

                    {selectedMethod.fields.includes('cardholderName') && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.cardholderName}
                        </label>
                        <Input 
                          placeholder="John Doe"
                          className="h-12"
                        />
                      </div>
                    )}

                    {selectedMethod.fields.includes('phoneNumber') && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.phoneNumber}
                        </label>
                        <Input 
                          placeholder="+20 1234567890"
                          className="h-12"
                        />
                      </div>
                    )}
                  </div>

                  {/* Order Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Order Summary</h4>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">{plans[selectedPlan].name}</span>
                      <span className="font-semibold">
                        {plans[selectedPlan].price} {plans[selectedPlan].currency}
                      </span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between items-center font-bold">
                        <span>Total</span>
                        <span className="text-blue-600">
                          {plans[selectedPlan].price} {plans[selectedPlan].currency}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Button */}
                  <Button 
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  >
                    {isProcessing ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>{t.processing}</span>
                      </div>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        {t.payNow} {plans[selectedPlan].price} {plans[selectedPlan].currency}
                      </>
                    )}
                  </Button>

                  {/* Security Features */}
                  <div className="grid grid-cols-2 gap-4 text-center text-sm text-gray-600">
                    <div className="flex items-center justify-center space-x-1">
                      <Shield className="w-4 h-4 text-green-500" />
                      <span>{t.encrypted}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Zap className="w-4 h-4 text-blue-500" />
                      <span>{t.instantActivation}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Please select a payment method to continue</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Money Back Guarantee */}
          <Alert className="mt-6">
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>{t.moneyBack}</strong> - Try risk-free with our satisfaction guarantee.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;

