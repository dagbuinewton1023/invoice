'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';
import InvoiceItem from './invoice-item';
import { useInvoice } from '@/context/invoice-context';

export default function ItemsList() {
  const { invoice, addItem } = useInvoice();
  console.log(invoice);
  return (
    <div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Invoice Details</CardTitle>
          <Button
            size="sm"
            onClick={() => {
              addItem();
            }}
            className='cursor-pointer'
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {invoice.items.map((item, index) => {
            return (
              <InvoiceItem
                key={item.id}
                item={item}
                index={index}
                canRemove={invoice.items.length > 1}
              />
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
