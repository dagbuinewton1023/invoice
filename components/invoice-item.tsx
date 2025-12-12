import { Trash } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
// the type is used because the import is the same as the export default function name
import type { InvoiceItem as InvoiceItemType } from '@/types/invoice';
import { useInvoice } from '@/context/invoice-context';

interface InvoiceItemsProps {
  item: InvoiceItemType;
  index: number;
  canRemove: boolean;
}

export default function InvoiceItem({
  item,
  index,
  canRemove,
}: InvoiceItemsProps) {
  const { removeItem, updateItem } = useInvoice();

  const handleQuantityChange = (value: string) => {
    // Allow empty string temporarily, but convert to number for calculations
    if (value === '') {
      updateItem(index, 'quantity', '');
    } else {
      const numValue = Number.parseInt(value);
      if (!isNaN(numValue) && numValue >= 0) {
        updateItem(index, 'quantity', numValue);
      }
    }
  };

  const handleQuantityBlur = () => {
    // If empty on blur, set to 1
    if (item.quantity === '' || item.quantity === 0) {
      updateItem(index, 'quantity', 1);
    }
  };

  const handleRateChange = (value: string) => {
    // Allow empty string temporarily, but convert to number for calculations
    if (value === '') {
      updateItem(index, 'rate', '');
    } else {
      const numValue = Number.parseFloat(value);
      if (!isNaN(numValue) && numValue >= 0) {
        updateItem(index, 'rate', numValue);
      }
    }
  };

  const handleRateBlur = () => {
    // If empty on blur, set to 0
    if (item.rate === '') {
      updateItem(index, 'rate', 0);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-4 p-4 border rounded-lg ">
      <div className="grid w-full items-center gap-3 col-span-5">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          type="text"
          value={item.description}
          onChange={(e) => {
            updateItem(index, 'description', e.target.value);
          }}
          className="w-full"
          placeholder="Item description"
        />
      </div>
      <div className="grid w-full items-center gap-3 col-span-2">
        <Label htmlFor="quantity">Quantity</Label>
        <Input
          id="quantity"
          type="number"
          min={1}
          step={0.01}
          value={item.quantity}
          onChange={(e) => {
            handleQuantityChange(e.target.value);
          }}
          onBlur={handleQuantityBlur}
          className="w-full"
        />
      </div>
      <div className="grid w-full items-center gap-3 col-span-2">
        <Label htmlFor="rate">Rate</Label>
        <Input
          id="rate"
          type="number"
          min={1}
          step={0.01}
          value={item.rate}
          onChange={(e) => {
            handleRateChange(e.target.value)
          }}
          onBlur={handleRateBlur}
          className="w-full"
        />
      </div>
      <div className="grid w-full items-center gap-3 col-span-2">
        <Label htmlFor="amount">Amount</Label>
        <div
          id="amount"
          className="h-10 px-3 py-2 bg-gray-50 border rounded-md flex items-center"
        >
          ${typeof item.amount === "number" ? item.amount.toFixed(2) : "0.00"}
        </div>
      </div>
      <div className="col-span-1 flex items-end">
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            removeItem(index);
          }}
          disabled={!canRemove}
          className="cursor-pointer"
        >
          <Trash className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
