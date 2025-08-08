"""
Paymob Payment Gateway Integration for JobMind
Supports Egyptian payment methods: Visa/Mastercard, Vodafone Cash, Fawry
"""

import requests
import json
import os
from flask import Blueprint, request, jsonify
from flask_cors import cross_origin

payment_bp = Blueprint('payment', __name__)

class PaymobPaymentGateway:
    def __init__(self):
        # Paymob API Configuration
        self.api_key = os.getenv('PAYMOB_API_KEY', 'demo-api-key')
        self.integration_id_card = os.getenv('PAYMOB_CARD_INTEGRATION_ID', 'demo-card-integration')
        self.integration_id_wallet = os.getenv('PAYMOB_WALLET_INTEGRATION_ID', 'demo-wallet-integration')
        self.base_url = 'https://accept.paymob.com/api'
        
    def authenticate(self):
        """Get authentication token from Paymob"""
        try:
            url = f"{self.base_url}/auth/tokens"
            data = {"api_key": self.api_key}
            
            response = requests.post(url, json=data)
            if response.status_code == 201:
                return response.json().get('token')
            else:
                return None
        except Exception as e:
            print(f"Authentication error: {e}")
            return None
    
    def create_order(self, auth_token, amount_cents, currency='EGP'):
        """Create order in Paymob"""
        try:
            url = f"{self.base_url}/ecommerce/orders"
            data = {
                "auth_token": auth_token,
                "delivery_needed": "false",
                "amount_cents": amount_cents,
                "currency": currency,
                "items": []
            }
            
            response = requests.post(url, json=data)
            if response.status_code == 201:
                return response.json().get('id')
            else:
                return None
        except Exception as e:
            print(f"Order creation error: {e}")
            return None
    
    def get_payment_key(self, auth_token, order_id, amount_cents, integration_id, billing_data):
        """Get payment key for processing payment"""
        try:
            url = f"{self.base_url}/acceptance/payment_keys"
            data = {
                "auth_token": auth_token,
                "amount_cents": amount_cents,
                "expiration": 3600,
                "order_id": order_id,
                "billing_data": billing_data,
                "currency": "EGP",
                "integration_id": integration_id
            }
            
            response = requests.post(url, json=data)
            if response.status_code == 201:
                return response.json().get('token')
            else:
                return None
        except Exception as e:
            print(f"Payment key error: {e}")
            return None
    
    def process_card_payment(self, payment_data):
        """Process card payment (Visa/Mastercard)"""
        try:
            # Step 1: Authenticate
            auth_token = self.authenticate()
            if not auth_token:
                return {"success": False, "error": "Authentication failed"}
            
            # Step 2: Create order
            amount_cents = int(payment_data['amount'] * 100)  # Convert to cents
            order_id = self.create_order(auth_token, amount_cents)
            if not order_id:
                return {"success": False, "error": "Order creation failed"}
            
            # Step 3: Get payment key
            billing_data = {
                "apartment": "NA",
                "email": payment_data.get('email', 'customer@example.com'),
                "floor": "NA",
                "first_name": payment_data.get('first_name', 'Customer'),
                "street": "NA",
                "building": "NA",
                "phone_number": payment_data.get('phone', '+201234567890'),
                "shipping_method": "NA",
                "postal_code": "NA",
                "city": "Cairo",
                "country": "EG",
                "last_name": payment_data.get('last_name', 'User'),
                "state": "Cairo"
            }
            
            payment_key = self.get_payment_key(
                auth_token, 
                order_id, 
                amount_cents, 
                self.integration_id_card, 
                billing_data
            )
            
            if payment_key:
                # Return payment URL for iframe or redirect
                payment_url = f"https://accept.paymob.com/api/acceptance/iframes/YOUR_IFRAME_ID?payment_token={payment_key}"
                return {
                    "success": True,
                    "payment_url": payment_url,
                    "payment_key": payment_key,
                    "order_id": order_id
                }
            else:
                return {"success": False, "error": "Payment key generation failed"}
                
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def process_wallet_payment(self, payment_data, wallet_type):
        """Process wallet payment (Vodafone Cash, etc.)"""
        try:
            # Similar to card payment but with wallet integration ID
            auth_token = self.authenticate()
            if not auth_token:
                return {"success": False, "error": "Authentication failed"}
            
            amount_cents = int(payment_data['amount'] * 100)
            order_id = self.create_order(auth_token, amount_cents)
            if not order_id:
                return {"success": False, "error": "Order creation failed"}
            
            billing_data = {
                "apartment": "NA",
                "email": payment_data.get('email', 'customer@example.com'),
                "floor": "NA",
                "first_name": payment_data.get('first_name', 'Customer'),
                "street": "NA",
                "building": "NA",
                "phone_number": payment_data.get('phone', '+201234567890'),
                "shipping_method": "NA",
                "postal_code": "NA",
                "city": "Cairo",
                "country": "EG",
                "last_name": payment_data.get('last_name', 'User'),
                "state": "Cairo"
            }
            
            payment_key = self.get_payment_key(
                auth_token, 
                order_id, 
                amount_cents, 
                self.integration_id_wallet, 
                billing_data
            )
            
            if payment_key:
                return {
                    "success": True,
                    "payment_key": payment_key,
                    "order_id": order_id,
                    "wallet_type": wallet_type
                }
            else:
                return {"success": False, "error": "Payment key generation failed"}
                
        except Exception as e:
            return {"success": False, "error": str(e)}

# Initialize payment gateway
paymob_gateway = PaymobPaymentGateway()

@payment_bp.route('/process-payment', methods=['POST'])
@cross_origin()
def process_payment():
    """Process payment based on selected method"""
    try:
        data = request.get_json()
        payment_method = data.get('payment_method')
        payment_data = data.get('payment_data', {})
        
        if payment_method == 'visa':
            result = paymob_gateway.process_card_payment(payment_data)
        elif payment_method == 'vodafone':
            result = paymob_gateway.process_wallet_payment(payment_data, 'vodafone_cash')
        elif payment_method == 'fawry':
            result = paymob_gateway.process_wallet_payment(payment_data, 'fawry')
        else:
            # For demo purposes, simulate successful payment
            result = {
                "success": True,
                "transaction_id": f"demo_{payment_method}_{hash(str(payment_data)) % 10000}",
                "message": "Payment processed successfully (Demo Mode)"
            }
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@payment_bp.route('/payment-callback', methods=['POST'])
@cross_origin()
def payment_callback():
    """Handle payment callback from Paymob"""
    try:
        data = request.get_json()
        
        # Verify callback authenticity (implement HMAC verification in production)
        transaction_id = data.get('id')
        success = data.get('success', False)
        
        if success:
            # Update subscription status in database
            # Send confirmation email
            # Activate premium features
            return jsonify({"status": "success", "message": "Payment confirmed"})
        else:
            return jsonify({"status": "failed", "message": "Payment failed"})
            
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@payment_bp.route('/subscription-plans', methods=['GET'])
@cross_origin()
def get_subscription_plans():
    """Get available subscription plans with correct pricing"""
    plans = {
        "free": {
            "name": "Free Plan",
            "price": 0,
            "currency": "EGP",
            "period": "forever",
            "features": [
                "CV Scanner",
                "ChatCV (Limited)",
                "Basic Support"
            ]
        },
        "monthly": {
            "name": "Monthly Plan",
            "price": 99,
            "currency": "EGP",
            "period": "month",
            "features": [
                "All Tools",
                "ChatCV (Unlimited)",
                "Review Me",
                "Job Suggestions from LinkedIn",
                "Email Support"
            ]
        },
        "yearly": {
            "name": "Yearly Plan",
            "price": 899,
            "currency": "EGP",
            "period": "year",
            "savings": "25%",
            "features": [
                "All Tools",
                "ChatCV (Unlimited)",
                "Review Me",
                "Job Suggestions from LinkedIn",
                "Priority Support",
                "25% Discount"
            ]
        }
    }
    
    return jsonify({"success": True, "plans": plans})

