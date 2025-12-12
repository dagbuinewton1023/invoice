'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useInvoice } from '@/context/invoice-context';

export default function BasicDetails() {
  const { invoice, updateInvoice } = useInvoice();
  console.log(invoice);

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Invoice Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid w-full items-center gap-3">
            <Label htmlFor="invoiceNumber">Invoice Number</Label>
            <Input
              id="invoiceNumber"
              value={invoice.invoiceNumber}
              onChange={(e) => {
                updateInvoice({ invoiceNumber: e.target.value });
              }}
              type="text"
              className="w-full"
            />
          </div>
          <div className="grid w-full items-center gap-3">
            <Label htmlFor="invoiceDate">Invoice Date</Label>
            <Input
              id="invoiceDate"
              value={invoice.date}
              onChange={(e) => {
                updateInvoice({ date: e.target.value });
              }}
              type="date"
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
