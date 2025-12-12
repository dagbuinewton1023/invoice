'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { useInvoice } from '@/context/invoice-context';

export default function ContactDetails() {
  const {invoice, updateInvoice} = useInvoice()
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>From & To</CardTitle>
        </CardHeader>
        <CardContent className=" grid grid-cols-1 md:grid-cols-2 gap-x-5">
          <div className='mb-5 md:mb-0'>
            <CardHeader className='font-semibold p-0'>From (Your Details)</CardHeader>
            <CardContent className='px-0'>
              <div className="grid w-full items-center gap-3 mt-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={invoice.fromName}
                  onChange={(e)=>{updateInvoice({fromName: e.target.value})}}
                  type="text"
                  placeholder="acme"
                  className="w-full"
                />
              </div>
              <div className="grid w-full items-center gap-3 mt-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={invoice.fromEmail}
                  onChange={(e)=>{updateInvoice({fromEmail: e.target.value})}}
                  placeholder="acem@mail.com"
                  className="w-full"
                />
              </div>
            </CardContent>
          </div>

          <div>
            <CardHeader className='font-semibold px-0'>To (Client Details)</CardHeader>
            <CardContent className='px-0'>
              <div className="grid w-full items-center gap-3 mt-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={invoice.toName}
                  onChange={(e)=>{updateInvoice({toName: e.target.value})}}
                  placeholder="john doe"
                  className="w-full"
                />
              </div>
              <div className="grid w-full items-center gap-3 mt-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={invoice.toEmail}
                  onChange={(e)=>{updateInvoice({toEmail: e.target.value})}}
                  placeholder="john@doe.com"
                  className="w-full"
                />
              </div>
            </CardContent>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
