import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Building2, Eye, Edit, MapPin, Phone, Star, ArrowLeft, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import { businesses } from '../mockData';

const MyBusinessesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // In production, this would fetch user's businesses from backend
  // For now, we'll show an empty state with ability to add businesses
  const [myBusinesses] = useState([]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Login Required</CardTitle>
            <CardDescription>Please sign in to manage your businesses</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/auth">
              <Button className="w-full bg-green-600 hover:bg-green-700 border-l-4 border-red-600">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-green-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center text-green-700 hover:text-green-800 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to home
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">My Businesses</h1>
            <p className="text-gray-600">Manage your business listings on Businesses.africa</p>
          </div>
          <Link to="/add-business">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 border-l-4 border-red-600 mt-4 md:mt-0">
              <Plus className="w-5 h-5 mr-2" />
              Add New Business
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Businesses</p>
                  <p className="text-3xl font-bold text-gray-900">{myBusinesses.length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Reviews</p>
                  <p className="text-3xl font-bold text-gray-900">0</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Views</p>
                  <p className="text-3xl font-bold text-gray-900">0</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Business Listings */}
        {myBusinesses.length === 0 ? (
          /* Empty State */
          <Card className="border-2 border-dashed border-gray-300">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No businesses yet</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Start building your online presence by adding your first business listing. 
                It's free and takes just a few minutes!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/add-business">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 border-l-4 border-red-600">
                    <Plus className="w-5 h-5 mr-2" />
                    Add Your First Business
                  </Button>
                </Link>
                <Link to="/businesses">
                  <Button size="lg" variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                    Browse Listings
                  </Button>
                </Link>
              </div>

              {/* How it Works */}
              <div className="mt-12 pt-12 border-t">
                <h4 className="text-lg font-semibold text-gray-900 mb-6">How it works</h4>
                <div className="grid md:grid-cols-3 gap-6 text-left">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      1
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">Add Your Business</h5>
                      <p className="text-sm text-gray-600">
                        Fill in your business details, contact info, and upload photos
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      2
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">Get Verified</h5>
                      <p className="text-sm text-gray-600">
                        Submit proof of ownership and we'll verify your listing
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      3
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">Connect & Grow</h5>
                      <p className="text-sm text-gray-600">
                        Start receiving reviews and connect with customers
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* Business List */
          <div className="space-y-4">
            {myBusinesses.map((business) => (
              <Card key={business.id} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="relative w-full md:w-48 h-48 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        src={business.image}
                        alt={business.name}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-3 right-3 bg-green-500">
                        Active
                      </Badge>
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-1">{business.name}</h3>
                          <Badge variant="secondary">{business.category}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <Link to={`/business/${business.id}`}>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-4 line-clamp-2">{business.description}</p>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span className="line-clamp-1">{business.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>{business.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Star className="w-4 h-4 text-orange-400" />
                          <span className="font-semibold">{business.rating || 'No reviews yet'}</span>
                          {business.reviewCount > 0 && (
                            <span className="text-gray-600">({business.reviewCount} reviews)</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Eye className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">0 views this month</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Additional Resources */}
        <Card className="mt-8 bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Need help claiming an existing business?</h3>
                <p className="text-gray-700 mb-4">
                  If your business is already listed on Businesses.africa, you can claim it to manage the information and respond to reviews.
                </p>
                <Link to="/businesses">
                  <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-100">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Find Your Business
                  </Button>
                </Link>
              </div>
              <div className="w-full md:w-auto">
                <div className="relative">
                  <img
                    src="https://customer-assets.emergentagent.com/job_afroreviews/artifacts/thrcszqk_bakari-mustafa-v9IIjmZACPI-unsplash.jpg"
                    alt="African business professional"
                    className="rounded-lg shadow-md w-full md:w-80 h-auto"
                  />
                  <a
                    href="https://unsplash.com/photos/man-sitting-facing-monitor-inside-room-v9IIjmZACPI?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded hover:bg-black/90 transition-colors"
                  >
                    Photo by Bakari Mustafa
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MyBusinessesPage;
