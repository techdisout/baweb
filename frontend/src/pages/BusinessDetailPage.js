import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Globe,
  Clock,
  Star,
  ChevronLeft,
  ExternalLink,
  Mail,
  MessageSquare,
  Building2
} from 'lucide-react';
import { businesses, reviews } from '../mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Progress } from '../components/ui/progress';

const BusinessDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const business = businesses.find((b) => b.id === parseInt(id));
  const businessReviews = reviews.filter((r) => r.businessId === parseInt(id));
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Business not found</h2>
          <Link to="/businesses">
            <Button variant="link">Back to listings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!user) {
      toast({
        title: 'Login required',
        description: 'Please log in to submit a review',
        variant: 'destructive'
      });
      return;
    }
    if (rating === 0) {
      toast({
        title: 'Rating required',
        description: 'Please select a star rating',
        variant: 'destructive'
      });
      return;
    }
    toast({
      title: 'Review submitted!',
      description: 'Thank you for your feedback'
    });
    setRating(0);
    setReviewText('');
  };

  const ratingDistribution = [
    { stars: 5, percentage: 70 },
    { stars: 4, percentage: 20 },
    { stars: 3, percentage: 7 },
    { stars: 2, percentage: 2 },
    { stars: 1, percentage: 1 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link to="/businesses">
            <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to listings
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">{business.name}</h1>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="mb-2">{business.category}</Badge>
                  {business.subcategory && (
                    <Badge variant="outline" className="mb-2 bg-white/20 border-white/30 text-white">
                      {business.subcategory}
                    </Badge>
                  )}
                </div>
              </div>
              {business.rating ? (
                <Card className="bg-white/95 backdrop-blur border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Star className="w-8 h-8 fill-orange-400 text-orange-400" />
                      <div>
                        <div className="text-3xl font-bold text-gray-900">{business.rating}</div>
                        <div className="text-sm text-gray-600">{business.reviewCount} reviews</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-green-600 border-l-4 border-red-600">
                  <CardContent className="p-4 text-white text-center">
                    <Star className="w-8 h-8 mx-auto mb-2 text-white" />
                    <div className="text-sm font-semibold">No reviews yet</div>
                    <div className="text-xs opacity-90">Be the first!</div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{business.description}</p>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                {business.reviewCount === 0 ? (
                  /* No Reviews - Single CTA */
                  <div className="text-center py-12 mb-8">
                    <div className="flex justify-center mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="w-8 h-8 text-gray-300"
                        />
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">No Reviews Yet</h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      Be the first to share your experience with {business.name} and help others make informed decisions!
                    </p>
                    {!user && (
                      <Link to="/auth" state={{ from: { pathname: `/business/${business.id}` } }}>
                        <Button size="lg" className="bg-green-600 hover:bg-green-700 border-l-4 border-red-600">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Sign Up to Write First Review
                        </Button>
                      </Link>
                    )}
                  </div>
                ) : (
                  /* Rating Distribution - Only show if there are reviews */
                  <div className="mb-8 pb-8 border-b">
                    <div className="flex items-center gap-8 mb-4">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-gray-900">{business.rating}</div>
                        <div className="flex items-center justify-center my-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-5 h-5 ${
                                star <= business.rating
                                  ? 'fill-orange-400 text-orange-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="text-sm text-gray-600">{business.reviewCount} reviews</div>
                      </div>
                      <div className="flex-1 space-y-2">
                        {ratingDistribution.map((dist) => (
                          <div key={dist.stars} className="flex items-center gap-2">
                            <span className="text-sm text-gray-600 w-8">{dist.stars}</span>
                            <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                            <Progress value={dist.percentage} className="flex-1 h-2" />
                            <span className="text-sm text-gray-600 w-12">{dist.percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Write Review Form - Only show if user is logged in */}
                {user && (
                  <form onSubmit={handleSubmitReview} className="mb-8 pb-8 border-b">
                    <h3 className="font-semibold text-gray-900 mb-4">Write a Review</h3>
                    <div className="mb-4">
                      <div className="flex gap-2 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="transition-transform hover:scale-110"
                          >
                            <Star
                              className={`w-8 h-8 cursor-pointer ${
                                star <= rating
                                  ? 'fill-orange-400 text-orange-400'
                                  : 'text-gray-300 hover:text-orange-200'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <Textarea
                      placeholder="Share your experience..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="mb-4"
                      rows={4}
                    />
                    <Button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 border-l-4 border-red-600"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Submit Review
                    </Button>
                  </form>
                )}

                {/* Reviews List */}
                {businessReviews.length > 0 ? (
                  <div className="space-y-6">
                    {businessReviews.map((review) => (
                      <div key={review.id} className="flex gap-4">
                        <Avatar>
                          <AvatarImage src={review.userImage} />
                          <AvatarFallback>{review.userName[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                              <div className="flex items-center gap-2">
                                <div className="flex">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                      key={star}
                                      className={`w-4 h-4 ${
                                        star <= review.rating
                                          ? 'fill-orange-400 text-orange-400'
                                          : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-gray-500">{review.date}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p className="text-lg">No reviews yet. {user ? 'Be the first to review!' : 'Sign up to be the first reviewer!'}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-gray-900 mb-1">Address</div>
                    <p className="text-gray-600 text-sm">{business.address}</p>
                  </div>
                </div>
                {business.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 mb-1">Phone</div>
                      <a href={`tel:${business.phone}`} className="text-orange-600 hover:underline text-sm">
                        {business.phone}
                      </a>
                    </div>
                  </div>
                )}
                {business.website && (
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 mb-1">Website</div>
                      <a
                        href={business.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-600 hover:underline text-sm flex items-center gap-1"
                      >
                        Visit website <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}
                {business.hours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 mb-1">Hours</div>
                      <p className="text-gray-600 text-sm">{business.hours}</p>
                    </div>
                  </div>
                )}
                {business.googleProfile && (
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 border-l-4 border-red-600"
                    onClick={() => window.open(business.googleProfile, '_blank')}
                  >
                    View on Google Maps
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Claim Business CTA */}
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-red-600">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Own this business?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Claim this page to update information and respond to reviews
                </p>
                <Link to={`/claim-business/${business.id}`}>
                  <Button className="w-full bg-green-600 hover:bg-green-700 border-l-4 border-red-600">
                    Claim This Business
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDetailPage;
