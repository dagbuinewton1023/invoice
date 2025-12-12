'use client';

import InvoiceForm from '@/components/invoice-form';
import InvoicePreview from '@/components/invoice-preview';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [showPreview, setShowPreview] = useState(false);

  if (showPreview) {
    return <InvoicePreview  onBack={()=> setShowPreview(false)}/>;
  }
  return (
    <>
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div className="">
              <h1 className="text-2xl font-bold">Invoice Generator</h1>
              <p className="text-gray-600">
                Create professional invoices quickly
              </p>
            </div>
            <Button
              onClick={() => setShowPreview(true)}
              className="cursor-pointer"
            >
              <Eye
                className="w-4h4
               mr2"
              />
              Preview
            </Button>
          </div>
          <InvoiceForm />
        </div>
      </div>
    </>
  );
}
