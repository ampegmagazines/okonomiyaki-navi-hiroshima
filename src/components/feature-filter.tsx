'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Filter } from 'lucide-react';
import { getGroupedFeatures } from '@/data/restaurants';

interface FeatureFilterProps {
  selectedFeatures: string[];
  onFeaturesChange: (features: string[]) => void;
}

export function FeatureFilter({ selectedFeatures, onFeaturesChange }: FeatureFilterProps) {
  const groupedFeatures = getGroupedFeatures();

  const toggleFeature = (feature: string) => {
    if (selectedFeatures.includes(feature)) {
      onFeaturesChange(selectedFeatures.filter(f => f !== feature));
    } else {
      onFeaturesChange([...selectedFeatures, feature]);
    }
  };

  const clearAll = () => {
    onFeaturesChange([]);
  };

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">特徴でフィルター</h3>
          {selectedFeatures.length > 0 && (
            <Badge variant="secondary">
              {selectedFeatures.length}件選択中
            </Badge>
          )}
        </div>
        
        {selectedFeatures.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearAll}>
            <X className="w-4 h-4 mr-1" />
            すべてクリア
          </Button>
        )}
      </div>

      {/* 選択中の特徴 */}
      {selectedFeatures.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-600">選択中の特徴</h4>
          <div className="flex flex-wrap gap-2">
            {selectedFeatures.map((feature) => (
              <Badge
                key={feature}
                variant="default"
                className="cursor-pointer hover:bg-primary/80"
                onClick={() => toggleFeature(feature)}
              >
                {feature}
                <X className="w-3 h-3 ml-1" />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* グループ化された特徴（常時表示） */}
      <div className="space-y-4">
        {Object.entries(groupedFeatures).map(([groupName, features]) => (
          <div key={groupName} className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-gray-700">{groupName}</h4>
              <Badge variant="outline" className="text-xs">
                {features.filter(f => selectedFeatures.includes(f)).length} / {features.length}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {features.map((feature) => {
                const isSelected = selectedFeatures.includes(feature);
                return (
                  <Badge
                    key={feature}
                    variant={isSelected ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/10 justify-center py-2 text-xs transition-colors"
                    onClick={() => toggleFeature(feature)}
                  >
                    {feature}
                  </Badge>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}