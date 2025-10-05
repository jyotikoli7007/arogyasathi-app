import { Heart, Droplets, Utensils, Moon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface HealthTip {
  id: string;
  icon: 'heart' | 'water' | 'nutrition' | 'sleep';
  title: string;
  description: string;
  category: string;
}

const iconMap = {
  heart: Heart,
  water: Droplets,
  nutrition: Utensils,
  sleep: Moon
};

const healthTips: HealthTip[] = [
  {
    id: '1',
    icon: 'water',
    title: 'Stay Hydrated',
    description: 'Drink at least 8-10 glasses of clean water daily to maintain good health.',
    category: 'Daily Wellness'
  },
  {
    id: '2',
    icon: 'nutrition',
    title: 'Balanced Diet',
    description: 'Include fruits, vegetables, and whole grains in your daily meals.',
    category: 'Nutrition'
  },
  {
    id: '3',
    icon: 'sleep',
    title: 'Quality Sleep',
    description: 'Get 7-8 hours of sleep each night for better immunity and health.',
    category: 'Rest & Recovery'
  }
];

export default function HealthTipCard() {
  // Get random tip on each visit
  const randomTip = healthTips[Math.floor(Math.random() * healthTips.length)];
  const Icon = iconMap[randomTip.icon];

  return (
    <Card className="card-health bg-gradient-subtle border-0 shadow-soft">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-accent-blue bg-accent-blue/10 px-2 py-1 rounded-full">
                {randomTip.category}
              </span>
              <span className="text-xs text-muted-foreground">Daily Tip</span>
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-2">
              {randomTip.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {randomTip.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}