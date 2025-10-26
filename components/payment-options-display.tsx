'use client';

import type React from 'react';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'; // Import Dialog components
import { Input } from '@/components/ui/input'; // Import Input
import { Label } from '@/components/ui/label'; // Import Label
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'; // Import Select
import { Textarea } from '@/components/ui/textarea'; // Import Textarea
import {
  Bitcoin,
  DollarSign,
  EclipseIcon as Ethereum,
  IndianRupee,
  Banknote,
  Copy,
  Check,
  Loader2,
} from 'lucide-react'; // Import Loader2
import Link from 'next/link';
import infoData from '@/data/info.json';
import { motion, AnimatePresence } from 'framer-motion'; // Import motion and AnimatePresence

// Payment info object
const info = {
  crypto: [
    {
      name: 'Bitcoin (BTC)',
      icon: Bitcoin,
      address: '3HHn57oBNNEM2t2xRj7PyxmJ6RFka6ifYR',
    },
    {
      name: 'USDT (TRC20)',
      icon: DollarSign,
      address: 'TAmTHkR7C3CdUUyzPWcUChUp3GmobccVCG',
    },
    {
      name: 'Ethereum (ETH) (ErC 20)',
      icon: Ethereum,
      address: '0x28d07991384f543988a62c157dda357f27ad9b6e',
    },
  ],
  traditional: [
    {
      name: 'UPI ID',
      icon: IndianRupee,
      id: 'shadowsuit.shop@slc',
      note: '(For Indian customers only. Please add order reference in notes.)',
    },
    {
      name: 'PayPal',
      icon: Banknote,
      link: 'Https://paypal.me/@VinayVerma867',
      description: 'Click the button below to proceed with PayPal payment.',
    },
    // {
    //   name: 'Bank Transfer',
    //   icon: Banknote,
    //   details: {
    //     bankName: 'Your Bank Name',
    //     accountNumber: '0650295573',
    //     ifscCode: 'KKBK0005199',
    //     accountHolder: 'Your Name / Company Name',
    //   },
    //   note: '(For Indian customers only. Please contact us before initiating a bank transfer to confirm details and receive a unique reference.)',
    // },
  ],
  currencies: [
    { value: 'BTC', label: 'Bitcoin (BTC)' },
    { value: 'USDT', label: 'USDT (Tether)' },
    { value: 'ETH', label: 'Ethereum (ETH)' },
    { value: 'UPI', label: 'UPI (INR)' },
    { value: 'BANK', label: 'Bank Transfer (INR)' },
    { value: 'PAYPAL', label: 'PayPal' },
  ],
  email: 'ribhusaha2003@gmail.com',
};

// Reusable Copy Button Component
function CopyButton({ textToCopy }: { textToCopy: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      alert('Address copied to clipboard.');
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy: ', err);
      alert('Could not copy address. Please try manually.');
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleCopy}
      className="text-neon-green hover:bg-neon-green/10 hover:text-neon-green transition-colors"
      aria-label="Copy to clipboard"
    >
      {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
    </Button>
  );
}

export default function PaymentOptionsDisplay() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showVerificationPopup, setShowVerificationPopup] = useState(false);
  const [paymentProofData, setPaymentProofData] = useState({
    toolName: '',
    name: '',
    email: '',
    phone: '',
    transactionId: '',
    amount: '',
    currency: '',
    proofFile: null as File | null,
    notes: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleProofFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setPaymentProofData(prev => ({ ...prev, [name]: value }));
  };

  const handleProofFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPaymentProofData(prev => ({ ...prev, proofFile: e.target.files![0] }));
    } else {
      setPaymentProofData(prev => ({ ...prev, proofFile: null }));
    }
  };

  const handleProofCurrencySelectChange = (value: string) => {
    setPaymentProofData(prev => ({ ...prev, currency: value }));
  };

  const handleSubmitProof = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Client-side validation
    if (
      !paymentProofData.toolName.trim() ||
      !paymentProofData.name.trim() ||
      !paymentProofData.email.trim() ||
      !paymentProofData.phone.trim() ||
      !paymentProofData.transactionId.trim() ||
      !paymentProofData.amount.trim() ||
      !paymentProofData.currency
    ) {
      alert('Please fill in all required fields.');
      return;
    }

    // Construct email body
    const emailBody = `
Tool/Shadow Ops Name: ${paymentProofData.toolName}
Name: ${paymentProofData.name}
Email: ${paymentProofData.email}
Phone: ${paymentProofData.phone}
Transaction ID: ${paymentProofData.transactionId}
Amount: ${paymentProofData.amount}
Currency: ${paymentProofData.currency}
Proof File: ${
      paymentProofData.proofFile ? paymentProofData.proofFile.name : 'None'
    }
Notes: ${paymentProofData.notes}
    `.trim();

    // Use mailto to open email client with pre-filled details
    const mailtoLink = `mailto:${
      infoData.paymentEmail
    }?subject=Payment Proof Submission&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoLink;

    alert(
      'Your email client has been opened with the payment details. Please attach the proof file if uploaded and send the email.'
    );

    // Reset form
    setPaymentProofData({
      toolName: '',
      name: '',
      email: '',
      phone: '',
      transactionId: '',
      amount: '',
      currency: '',
      proofFile: null,
      notes: '',
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-black text-white px-4 py-12">
      <div className="w-full max-w-4xl mx-auto text-center">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white text-neon-glow-red  mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Make a Payment
        </motion.h1>

        <Accordion
          type="single"
          collapsible
          className="w-full"
          value={isExpanded ? 'payment-options' : ''}
        >
          <AccordionItem value="payment-options" className="border-none">
            <AccordionTrigger
              className="w-full bg-neon-red text-white font-bold py-3 px-10 rounded-md  uppercase tracking-wider transition-all duration-300 hover:shadow-neon-red hover:scale-105 border-2 border-neon-red"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
            >
              {isExpanded ? 'Hide Payment Options' : 'Show Payment Options'}
            </AccordionTrigger>
            <AccordionContent className="pt-8">
              <div className="space-y-12">
                {/* Cryptocurrency Section */}
                <motion.div
                  className="bg-black/70 p-6 sm:p-8 rounded-lg border-2 border-neon-green shadow-[0_0_30px_rgba(0,255,157,0.2)] backdrop-blur-xl"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{
                    opacity: isExpanded ? 1 : 0,
                    y: isExpanded ? 0 : 50,
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-8 text-neon-glow-green">
                    Cryptocurrency
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {info.crypto.map((method, index) => (
                      <Card
                        key={index}
                        className="bg-black/60 border border-gray-700 text-left flex flex-col backdrop-blur-xl"
                      >
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-xl font-bold text-neon-glow-red">
                            {method.name}
                          </CardTitle>
                          <method.icon className="w-8 h-8 text-neon-green" />
                        </CardHeader>
                        <CardContent className="flex-grow pt-2 flex flex-col justify-between">
                          <p className="text-gray-300 text-sm mb-2">Address:</p>
                          <div className="flex items-center justify-between bg-gray-800 p-3 rounded-md border border-gray-700">
                            <span className="text-sm text-white break-all font-mono">
                              {method.address}
                            </span>
                            <CopyButton textToCopy={method.address} />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <p className="mt-8 text-gray-400 text-sm italic">
                    Always verify the address with us via WhatsApp/Telegram
                    before sending funds.
                  </p>
                </motion.div>

                {/* Traditional Payment Section */}
                <motion.div
                  className="bg-black/70 p-6 sm:p-8 rounded-lg border-2 border-neon-red shadow-[0_0_30px_rgba(255,0,122,0.2)] backdrop-blur-xl"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{
                    opacity: isExpanded ? 1 : 0,
                    y: isExpanded ? 0 : 50,
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-8 text-neon-glow-red">
                    Traditional Payment
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {info.traditional.map((method, index) => (
                      <Card
                        key={index}
                        className={`bg-black/60 border border-gray-700 text-left flex flex-col backdrop-blur-xl ${
                          method.name === 'Bank Transfer' ? 'md:col-span-2' : ''
                        }`}
                      >
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-xl font-bold text-neon-glow-green">
                            {method.name}
                          </CardTitle>
                          <method.icon className="w-8 h-8 text-neon-green" />
                        </CardHeader>
                        <CardContent className="flex-grow pt-2">
                          {method.name === 'UPI ID' && (
                            <>
                              <p className="text-gray-300 text-sm mb-2">ID:</p>
                              <div className="flex items-center justify-between bg-gray-800 p-3 rounded-md border border-gray-700">
                                <span className="text-sm text-white break-all font-mono">
                                  {method.id}
                                </span>
                                <CopyButton textToCopy={method.id} />
                              </div>
                              {method.note && (
                                <p className="text-xs text-gray-400 mt-2">
                                  {method.note}
                                </p>
                              )}
                            </>
                          )}
                          {method.name === 'PayPal' && (
                            <>
                              <p className="text-gray-300 text-sm mb-4">
                                {method.description}
                              </p>
                              <Link
                                href={method.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full"
                              >
                                <Button className="w-full bg-neon-red text-white font-bold py-2 px-4 rounded-md uppercase tracking-wider transition-all duration-300 hover:shadow-neon-red hover:scale-105 border-2 border-neon-red">
                                  Pay with PayPal
                                </Button>
                              </Link>
                            </>
                          )}
                          {method.name === 'Bank Transfer' && (
                            <>
                              <div className="space-y-2 text-sm text-white">
                                <p>
                                  <span className="text-neon-red font-semibold">
                                    Bank Name:
                                  </span>{' '}
                                  {method.details.bankName}
                                </p>
                                <p>
                                  <span className="text-neon-red font-semibold">
                                    Account Number:
                                  </span>{' '}
                                  {method.details.accountNumber}
                                </p>
                                <p>
                                  <span className="text-neon-red font-semibold">
                                    IFSC Code:
                                  </span>{' '}
                                  {method.details.ifscCode}
                                </p>
                                <p>
                                  <span className="text-neon-red font-semibold">
                                    Account Holder Name:
                                  </span>{' '}
                                  {method.details.accountHolder}
                                </p>
                              </div>
                              {method.note && (
                                <p className="text-xs text-gray-400 mt-4">
                                  {method.note}
                                </p>
                              )}
                            </>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              </div>
              {/* Payment Proof Form Section */}
              <motion.div
                className="mt-12 bg-black/70 p-6 sm:p-8 rounded-lg border-2 border-neon-green shadow-[0_0_30px_rgba(0,255,157,0.2)] backdrop-blur-xl"
                initial={{ opacity: 0, y: 50 }}
                animate={{
                  opacity: isExpanded ? 1 : 0,
                  y: isExpanded ? 0 : 50,
                }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-neon-glow-red mb-8">
                  Upload Payment Verification
                </h2>
                <p className="text-gray-400 mb-6 text-lg">
                  Once you've made the payment using one of the methods above,
                  please fill out this form to help us verify your transaction
                  quickly.
                </p>
                <form
                  onSubmit={handleSubmitProof}
                  className="space-y-6 text-left"
                >
                  <div>
                    <Label
                      htmlFor="toolName"
                      className="text-neon-green text-lg mb-2 block"
                    >
                      Tool/Shadow Ops Name{' '}
                      <span className="text-neon-red">*</span>
                    </Label>
                    <Input
                      id="toolName"
                      name="toolName"
                      type="text"
                      value={paymentProofData.toolName}
                      onChange={handleProofFormChange}
                      required
                      className="bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                      placeholder="e.g., ShadowSuite Pro"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <Label
                        htmlFor="name"
                        className="text-neon-green text-lg mb-2 block"
                      >
                        Name <span className="text-neon-red">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={paymentProofData.name}
                        onChange={handleProofFormChange}
                        required
                        className="bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="email"
                        className="text-neon-green text-lg mb-2 block"
                      >
                        Email <span className="text-neon-red">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={paymentProofData.email}
                        onChange={handleProofFormChange}
                        required
                        className="bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="phone"
                        className="text-neon-green text-lg mb-2 block"
                      >
                        Phone Number <span className="text-neon-red">*</span>
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={paymentProofData.phone}
                        onChange={handleProofFormChange}
                        required
                        className="bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                  </div>
                  <div>
                    <Label
                      htmlFor="transactionId"
                      className="text-neon-green text-lg mb-2 block"
                    >
                      Transaction ID / Hash{' '}
                      <span className="text-neon-red">*</span>
                    </Label>
                    <Input
                      id="transactionId"
                      name="transactionId"
                      type="text"
                      value={paymentProofData.transactionId}
                      onChange={handleProofFormChange}
                      required
                      className="bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                      placeholder="e.g., 0xabc123def456..."
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label
                        htmlFor="amount"
                        className="text-neon-green text-lg mb-2 block"
                      >
                        Amount Paid <span className="text-neon-red">*</span>
                      </Label>
                      <Input
                        id="amount"
                        name="amount"
                        type="number"
                        step="0.00000001"
                        value={paymentProofData.amount}
                        onChange={handleProofFormChange}
                        required
                        className="bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                        placeholder="e.g., 0.005"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="currency"
                        className="text-neon-green text-lg mb-2 block"
                      >
                        Currency <span className="text-neon-red">*</span>
                      </Label>
                      <Select
                        onValueChange={handleProofCurrencySelectChange}
                        value={paymentProofData.currency}
                        required
                      >
                        <SelectTrigger
                          id="currency"
                          className="w-full bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                        >
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-neon-green text-white">
                          {info.currencies.map(currency => (
                            <SelectItem
                              key={currency.value}
                              value={currency.value}
                            >
                              {currency.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label
                      htmlFor="proofFile"
                      className="text-neon-green text-lg mb-2 block"
                    >
                      Upload Screenshot of Transaction (Optional)
                    </Label>
                    <Input
                      id="proofFile"
                      name="proofFile"
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleProofFileChange}
                      ref={fileInputRef}
                      className="bg-gray-900 border-neon-green text-white file:text-neon-green file:bg-gray-800 file:border-0 file:rounded-md file:py-2 file:px-4 file:mr-4 hover:file:bg-gray-700"
                    />
                    {paymentProofData.proofFile && (
                      <p className="text-sm text-gray-400 mt-2">
                        Selected file: {paymentProofData.proofFile.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="notes"
                      className="text-neon-green text-lg mb-2 block"
                    >
                      Additional Notes (Optional)
                    </Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={paymentProofData.notes}
                      onChange={handleProofFormChange}
                      rows={3}
                      className="bg-gray-900 border-neon-green text-white focus:ring-neon-red focus:border-neon-red"
                      placeholder="Any specific details about your order or payment..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-neon-red text-white font-bold py-3 px-8 rounded-md text-lg uppercase tracking-wider transition-all duration-300 hover:shadow-neon-red hover:scale-105 border-2 border-neon-red flex items-center justify-center gap-2"
                  >
                    Submit Payment Proof
                  </Button>
                </form>
              </motion.div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Payment Verification Pop-up */}
      <AnimatePresence>
        {showVerificationPopup && (
          <Dialog
            open={showVerificationPopup}
            onOpenChange={setShowVerificationPopup}
          >
            <DialogContent className="sm:max-w-[425px] bg-black/80 border-2 border-neon-green text-white p-6 rounded-lg shadow-[0_0_30px_rgba(0,255,157,0.2)] backdrop-blur-xl">
              <DialogHeader className="text-center">
                <DialogTitle className="text-2xl font-bold text-neon-glow-green">
                  Payment Verification
                </DialogTitle>
                <DialogDescription className="text-gray-400 mt-2">
                  Your payment is being verified. Please wait a moment.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-center py-6">
                <Loader2 className="h-16 w-16 animate-spin text-neon-red" />
              </div>
              <p className="text-center text-sm text-gray-500">
                You will be notified once the verification is complete.
              </p>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
}
