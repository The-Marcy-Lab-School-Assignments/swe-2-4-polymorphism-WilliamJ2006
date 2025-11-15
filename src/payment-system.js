/* eslint-disable max-classes-per-file */

class Payment {
  status = 'pending';
  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
  }
  process() {
    this.status = 'completed';
    return `Payment of $${this.amount} to ${this.recipient} completed`;
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }
}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient)
    this.cardNumber = cardNumber;
  }
  process() {
    return `${super.process()} via Credit Card ****${this.cardNumber.slice(this.cardNumber.length - 4)}`
  }
  getDetails() {
    return `${super.getDetails()} (Card: ****${this.cardNumber.slice(this.cardNumber.length - 4)})`
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient)
    this.email = email;
  }
  process() {
    return `${super.process()} via PayPal (${this.email})`
  }
  getDetails() {
    return `${super.getDetails()} (PayPal: ${this.email})`
  }
}

const processPayments = (payments) => {
  payments.forEach(payment => {
    console.log(payment.getDetails());
    console.log(payment.process())
  });
  // return (payments.map(payment => payment.amount).reduce((total, curr) => total + curr, 0))
  return (payments.reduce((acc, payment) => acc + payment.amount, 0))
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
