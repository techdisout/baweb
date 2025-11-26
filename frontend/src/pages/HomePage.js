import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, ChevronRight, TrendingUp } from 'lucide-react';
import { getCategoryWithCounts, featuredBusinesses } from '../mockData';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();
  const categoriesWithCounts = useMemo(() => getCategoryWithCounts(), []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/businesses?search=${searchQuery}&location=${location}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-50 via-green-50 to-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Discover African Businesses
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Connect with local businesses across Africa
            </p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
            <Card className="shadow-xl border-0">
              <CardContent className="p-2">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="flex-1 flex items-center gap-2 px-4 py-2 bg-white rounded-lg">
                    <Search className="w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search for businesses, services..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                    />
                  </div>
                  <div className="flex-1 flex items-center gap-2 px-4 py-2 bg-white rounded-lg">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-base transition-all duration-300 border-l-4 border-red-600"
                  >
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Browse Categories</h2>
            <Link to="/businesses">
              <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categoriesWithCounts.map((category) => (
              <Link key={category.id} to={`/businesses?category=${category.name}`}>
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group border border-gray-200 hover:border-green-400">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-500">
                      {category.count} {category.count === 1 ? 'business' : 'businesses'}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <h2 className="text-3xl font-bold text-gray-900">Top Rated Businesses</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBusinesses.map((business) => (
              <Link key={business.id} to={`/business/${business.id}`}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-0">
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={business.image}
                      alt={business.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                      {business.name}
                    </h3>
                    {business.rating ? (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                          <span className="font-semibold text-gray-900">{business.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">({business.reviewCount})</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 mb-2 text-green-600">
                        <Star className="w-4 h-4" />
                        <span className="text-sm font-medium">Be the first to review</span>
                      </div>
                    )}
                    <p className="text-sm text-gray-600 line-clamp-2">{business.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-green-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Own a Business?</h2>
          <p className="text-xl mb-8">
            Join thousands of African businesses connecting with customers every day
          </p>
          <Link to="/add-business">
            <Button
              size="lg"
              className="bg-white text-green-700 hover:bg-gray-50 px-8 py-6 text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl border-l-4 border-red-600"
            >
              Add Your Business
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
