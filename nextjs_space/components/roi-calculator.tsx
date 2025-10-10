
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Calculator, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ROIData {
  employees: number;
  hourlyCost: number;
  hoursPerWeek: number;
  errorRate: number;
  annualSavings: number;
  paybackMonths: number;
  threeYearROI: number;
}

export default function ROICalculator() {
  const [data, setData] = useState<ROIData>({
    employees: 100,
    hourlyCost: 50,
    hoursPerWeek: 10,
    errorRate: 5,
    annualSavings: 0,
    paybackMonths: 0,
    threeYearROI: 0
  });

  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate ROI in real-time
  useEffect(() => {
    const weeklyHoursLost = data.employees * data.hoursPerWeek * (data.errorRate / 100);
    const annualHoursLost = weeklyHoursLost * 52;
    const annualCostOfErrors = annualHoursLost * data.hourlyCost;
    
    // Innorve implementation cost estimate (based on Blueprint)
    const implementationCost = 150000; // Average project cost
    const annualSavings = annualCostOfErrors * 0.85; // 85% efficiency gain
    const paybackMonths = Math.ceil(implementationCost / (annualSavings / 12));
    const threeYearSavings = (annualSavings * 3) - implementationCost;
    const threeYearROI = ((threeYearSavings / implementationCost) * 100);

    setData(prev => ({
      ...prev,
      annualSavings: Math.round(annualSavings),
      paybackMonths: paybackMonths,
      threeYearROI: Math.round(threeYearROI)
    }));
  }, [data.employees, data.hourlyCost, data.hoursPerWeek, data.errorRate]);

  // Generate chart data for 3-year projection
  const chartData = Array.from({ length: 37 }, (_, i) => {
    const month = i;
    const implementationCost = 150000;
    const monthlySavings = data.annualSavings / 12;
    const cumulativeSavings = Math.max(0, (monthlySavings * month) - implementationCost);
    
    return {
      month: i === 0 ? 0 : i,
      savings: Math.round(cumulativeSavings),
      label: i === 0 ? 'Start' : `Month ${i}`
    };
  });

  const handleSaveCalculation = async () => {
    if (!email?.trim()) return;
    
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/roi-calculator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          email: email,
          companyName: companyName
        })
      });
      
      if (response.ok) {
        alert('Calculation saved! We\'ll send you a detailed report soon.');
        setEmail('');
        setCompanyName('');
      } else {
        throw new Error('Failed to save calculation');
      }
    } catch (error) {
      console.error('Error saving calculation:', error);
      alert('Error saving calculation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Calculator className="h-12 w-12 text-primary" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Interactive ROI Calculator
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Calculate your potential savings with Innorve's AI solutions. 
          Adjust the parameters below to see real-time ROI projections.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Controls */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Your Organization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Employees Slider */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Number of Employees</Label>
                <span className="font-medium text-primary">{data.employees}</span>
              </div>
              <Slider
                value={[data.employees]}
                onValueChange={(value) => setData(prev => ({ ...prev, employees: value[0] }))}
                max={1000}
                min={10}
                step={10}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>10</span>
                <span>1000+</span>
              </div>
            </div>

            {/* Hourly Cost Slider */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Average Hourly Cost ($)</Label>
                <span className="font-medium text-primary">${data.hourlyCost}</span>
              </div>
              <Slider
                value={[data.hourlyCost]}
                onValueChange={(value) => setData(prev => ({ ...prev, hourlyCost: value[0] }))}
                max={150}
                min={20}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>$20</span>
                <span>$150+</span>
              </div>
            </div>

            {/* Hours Per Week */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Hours/Week on Manual Tasks</Label>
                <span className="font-medium text-primary">{data.hoursPerWeek}h</span>
              </div>
              <Slider
                value={[data.hoursPerWeek]}
                onValueChange={(value) => setData(prev => ({ ...prev, hoursPerWeek: value[0] }))}
                max={40}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>1h</span>
                <span>40h</span>
              </div>
            </div>

            {/* Error Rate */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Current Error Rate (%)</Label>
                <span className="font-medium text-primary">{data.errorRate}%</span>
              </div>
              <Slider
                value={[data.errorRate]}
                onValueChange={(value) => setData(prev => ({ ...prev, errorRate: value[0] }))}
                max={20}
                min={1}
                step={0.5}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>1%</span>
                <span>20%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Your ROI Projection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <DollarSign className="h-6 w-6 text-success" />
                  </div>
                  <div className="text-2xl font-bold text-success">
                    ${data.annualSavings.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Annual Savings</div>
                </div>
                
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Clock className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="text-2xl font-bold text-secondary">
                    {data.paybackMonths}
                  </div>
                  <div className="text-sm text-gray-600">Months Payback</div>
                </div>
                
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <div className="text-2xl font-bold text-accent">
                    {data.threeYearROI}%
                  </div>
                  <div className="text-sm text-gray-600">3-Year ROI</div>
                </div>
              </div>

              {/* Chart */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="month" 
                      interval="preserveStartEnd"
                      tick={{ fontSize: 10 }}
                      tickLine={false}
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      tickLine={false}
                      tickFormatter={(value) => `$${(value / 1000)}K`}
                    />
                    <Tooltip 
                      formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Cumulative Savings']}
                      labelFormatter={(label) => label === 0 ? 'Start' : `Month ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="savings" 
                      stroke="var(--primary)" 
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Email Capture */}
              <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900">Get Detailed Report</h4>
                <div className="grid grid-cols-1 gap-3">
                  <Input
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    placeholder="Company name (optional)"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleSaveCalculation}
                  disabled={!email?.trim() || isSubmitting}
                  className="w-full btn-primary"
                >
                  {isSubmitting ? 'Sending...' : 'Get Custom Blueprint'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
