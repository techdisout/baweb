import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Star, Filter, SlidersHorizontal } from 'lucide-react';
import { businesses, getCategoryWithCounts } from '../mockData';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';

const BusinessListPage = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedSubcategory, setSelectedSubcategory] = useState(searchParams.get('subcategory') || 'all');
  const [sortBy, setSortBy] = useState('rating');
  const [minRating, setMinRating] = useState(0);

  // Get categories with counts
  const categoriesWithCounts = useMemo(() => getCategoryWithCounts(), []);

  // Get subcategories for selected category
  const selectedCategoryData = categoriesWithCounts.find(c => c.name === selectedCategory);
  const availableSubcategories = selectedCategoryData?.subcategories || [];

  const filteredBusinesses = useMemo(() => {
    let filtered = [...businesses];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (b) =>
          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by location
    if (location) {
      filtered = filtered.filter((b) =>
        b.address.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((b) => b.category === selectedCategory);
    }

    // Filter by subcategory
    if (selectedSubcategory !== 'all') {
      filtered = filtered.filter((b) => b.subcategory === selectedSubcategory);
    }

    // Filter by minimum rating
    if (minRating > 0) {
      filtered = filtered.filter((b) => b.rating >= minRating);
    }

    // Sort
    if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'reviews') {
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return filtered;
  }, [searchQuery, location, selectedCategory, selectedSubcategory, sortBy, minRating]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Bar */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 px-4 py-2 border rounded-lg bg-white">
              <Search className="w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search businesses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
              />
            </div>
            <div className="flex-1 flex items-center gap-2 px-4 py-2 border rounded-lg bg-white">
              <MapPin className="w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="reviews">Most Reviewed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <Card className="sticky top-32">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <SlidersHorizontal className="w-5 h-5 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Filters</h3>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <Label className="text-sm font-semibold text-gray-700 mb-3 block">
                    Category
                  </Label>
                  <Select value={selectedCategory} onValueChange={(v) => {
                    setSelectedCategory(v);
                    setSelectedSubcategory('all'); // Reset subcategory when category changes
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categoriesWithCounts.map((cat) => (
                        <SelectItem key={cat.id} value={cat.name}>
                          {cat.icon} {cat.name} ({cat.count})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Subcategory Filter - Only show if category has subcategories */}
                {availableSubcategories.length > 0 && selectedCategory !== 'all' && (
                  <div className="mb-6">
                    <Label className="text-sm font-semibold text-gray-700 mb-3 block">
                      Subcategory
                    </Label>
                    <Select value={selectedSubcategory} onValueChange={setSelectedSubcategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Subcategories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Subcategories</SelectItem>
                        {availableSubcategories.map((subcat) => (
                          <SelectItem key={subcat.id} value={subcat.name}>
                            {subcat.icon} {subcat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Rating Filter */}
                <div className="mb-6">
                  <Label className="text-sm font-semibold text-gray-700 mb-3 block">
                    Minimum Rating
                  </Label>
                  <Select value={minRating.toString()} onValueChange={(v) => setMinRating(Number(v))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any Rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Any Rating</SelectItem>
                      <SelectItem value="4">4+ Stars</SelectItem>
                      <SelectItem value="4.5">4.5+ Stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

              </CardContent>
            </Card>
          </aside>

          {/* Business List */}
          <div className="flex-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredBusinesses.length} Businesses Found
              </h2>
              <p className="text-gray-600 mt-1">
                {selectedCategory !== 'all' && `in ${selectedCategory}`}
              </p>
            </div>

            <div className="space-y-4">
              {filteredBusinesses.map((business) => (
                <Link key={business.id} to={`/business/${business.id}`}>
                  <Card className="hover:shadow-lg transition-all duration-300 border-0 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="relative md:w-64 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                          <img
                            src={business.image}
                            alt={business.name}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1 p-6">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-1">
                                {business.name}
                              </h3>
                              <div className="flex gap-2 mb-2">
                                <Badge variant="secondary">
                                  {business.category}
                                </Badge>
                                {business.subcategory && (
                                  <Badge variant="outline" className="text-xs">
                                    {business.subcategory}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            {business.rating ? (
                              <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full">
                                <Star className="w-5 h-5 fill-orange-400 text-orange-400" />
                                <span className="font-bold text-gray-900">{business.rating}</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                                <Star className="w-5 h-5 text-gray-400" />
                                <span className="text-sm text-gray-600">No reviews yet</span>
                              </div>
                            )}
                          </div>
                          <p className="text-gray-600 mb-4 line-clamp-2">{business.description}</p>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span className="line-clamp-1">{business.address}</span>
                            </div>
                            {business.reviewCount > 0 ? (
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4" />
                                <span>{business.reviewCount} reviews</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-green-600">
                                <Star className="w-4 h-4" />
                                <span>Be the first to review!</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredBusinesses.length === 0 && (
              <div className="text-center py-12">
                <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No businesses found</h3>
                <p className="text-gray-500">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessListPage;
