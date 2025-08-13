'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getFeaturedRestaurants, getAllAreas, getRestaurantsByFeatures, getRestaurantStats } from '@/data/restaurants'
import { Star, MapPin, Clock, Eye, Users } from 'lucide-react'
import { FeatureFilter } from '@/components/feature-filter'

export default function HomePage() {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  
  const allRestaurants = useMemo(() => 
    getRestaurantsByFeatures(selectedFeatures), [selectedFeatures]
  );
  
  const featuredRestaurants = useMemo(() =>
    allRestaurants.sort((a, b) => b.rating - a.rating).slice(0, 6), [allRestaurants]
  );
  
  const areas = getAllAreas();
  const stats = getRestaurantStats();

  return (
    <div>
      {/* ヒーローセクション */}
      <section className="okonomiyaki-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            広島お好み焼きガイド
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            広島の本格お好み焼きを愛するすべての人に、最高の店舗情報をお届けするWebアプリケーション
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              店舗を探す
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              エリアから選ぶ
            </Button>
          </div>
        </div>
      </section>

      {/* 統計情報 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stats.totalRestaurants}</div>
                <div className="text-gray-600 flex items-center justify-center gap-1">
                  <Users className="w-4 h-4" />
                  掲載店舗数
                </div>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stats.totalAreas}</div>
                <div className="text-gray-600 flex items-center justify-center gap-1">
                  <MapPin className="w-4 h-4" />
                  対象エリア数
                </div>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stats.totalViews}</div>
                <div className="text-gray-600 flex items-center justify-center gap-1">
                  <Eye className="w-4 h-4" />
                  閲覧者数
                </div>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stats.averageRating}</div>
                <div className="text-gray-600 flex items-center justify-center gap-1">
                  <Star className="w-4 h-4" />
                  平均評価
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 注目店舗 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">注目の店舗</h2>
          
          {/* フィルター機能 */}
          <div className="mb-8">
            <FeatureFilter 
              selectedFeatures={selectedFeatures}
              onFeaturesChange={setSelectedFeatures}
            />
          </div>

          {/* フィルター結果の表示 */}
          {selectedFeatures.length > 0 && (
            <div className="mb-6 text-center">
              <p className="text-gray-600">
                {allRestaurants.length}件の店舗が見つかりました
                {selectedFeatures.length > 0 && (
                  <span className="ml-2 text-primary font-medium">
                    （{selectedFeatures.join(', ')} でフィルタリング中）
                  </span>
                )}
              </p>
            </div>
          )}
          {featuredRestaurants.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">
                <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-lg">条件に合う店舗が見つかりませんでした</p>
                <p className="text-sm">フィルター条件を変更してください</p>
              </div>
              <Button 
                variant="outline" 
                onClick={() => setSelectedFeatures([])}
                className="mt-4"
              >
                フィルターをクリア
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="restaurant-card">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl">{restaurant.name}</CardTitle>
                    <Badge variant="secondary">{restaurant.area}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{restaurant.rating}</span>
                    </div>
                    <span className="text-gray-500">({restaurant.reviewCount})</span>
                    <Badge variant="outline" className="ml-auto">
                      {restaurant.priceRange}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {restaurant.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm mb-4">
                    <Clock className="w-4 h-4" />
                    <span className={restaurant.isOpen ? 'text-green-600' : 'text-red-600'}>
                      {restaurant.isOpen ? '営業中' : '営業時間外'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {restaurant.features.slice(0, 4).map((feature) => (
                      <Badge 
                        key={feature} 
                        variant={selectedFeatures.includes(feature) ? "default" : "outline"} 
                        className={`text-xs cursor-pointer transition-colors ${
                          selectedFeatures.includes(feature) 
                            ? "bg-primary hover:bg-primary/80" 
                            : "hover:bg-primary/10"
                        }`}
                        onClick={() => {
                          if (selectedFeatures.includes(feature)) {
                            setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
                          } else {
                            setSelectedFeatures([...selectedFeatures, feature]);
                          }
                        }}
                      >
                        {feature}
                      </Badge>
                    ))}
                    {restaurant.features.length > 4 && (
                      <Badge variant="secondary" className="text-xs">
                        +{restaurant.features.length - 4}
                      </Badge>
                    )}
                  </div>
                  <Button className="w-full">詳細を見る</Button>
                </CardContent>
              </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* エリア別クイックアクセス */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">エリアから探す</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {areas.map((area) => (
              <Card key={area} className="text-center hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">{area}</h3>
                  <p className="text-sm text-gray-600">
                    店舗を見る
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}