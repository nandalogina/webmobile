import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface VerificationResultProps {
  title: string;
  data: Record<string, string>;
  icon: string;
}

export function VerificationResult({ title, data, icon }: VerificationResultProps) {
  return (
    <Card className="mt-4 border-green-200 bg-green-50">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold text-green-800 flex items-center">
          <span className="mr-2">{icon}</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2 text-sm">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span className="text-gray-600 capitalize">
                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}:
              </span>
              <span className={key === 'status' && value === 'Aktif' ? 'font-medium text-green-600' : 'font-medium'}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}