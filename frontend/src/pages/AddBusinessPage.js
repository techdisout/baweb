import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, MapPin, Phone, Globe, Clock, Upload } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/use-toast';
import { getCategoryWithCounts } from '../mockData';

const AddBusinessPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    description: '',
    address: '',
    phone: '',
    website: '',
    hours: ''
  });

  // Get categories with counts
  const categoriesWithCounts = useMemo(() => getCategoryWithCounts(), []);

  // Get subcategories for selected category
  const selectedCategoryData = categoriesWithCounts.find(c => c.name === formData.category);
  const availableSubcategories = selectedCategoryData?.subcategories || [];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: 'Login required',
        description: 'Please log in to add a business',
        variant: 'destructive'
      });
      navigate('/auth', { state: { from: { pathname: '/add-business' } } });
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'Business submitted!',
        description: 'Your business listing will be reviewed and published soon.'
      });
      setLoading(false);
      navigate('/businesses');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-green-50 to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Add Your Business</h1>
          <p className="text-lg text-gray-600">
            Join thousands of African businesses reaching customers every day
          </p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle>Business Information</CardTitle>
            <CardDescription>Fill in the details about your business</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Business Name */}
              <div>
                <Label htmlFor="name">Business Name *</Label>
                <div className="relative mt-1">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="name"
                    placeholder="Enter business name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.category} onValueChange={(v) => {
                  handleChange('category', v);
                  handleChange('subcategory', ''); // Reset subcategory when category changes
                }}>
                  <SelectTrigger className="mt-1" id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categoriesWithCounts.map((cat) => (
                      <SelectItem key={cat.id} value={cat.name}>
                        {cat.icon} {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Subcategory - Only show if category has subcategories */}
              {availableSubcategories.length > 0 && (
                <div>
                  <Label htmlFor="subcategory">Subcategory *</Label>
                  <Select value={formData.subcategory} onValueChange={(v) => handleChange('subcategory', v)}>
                    <SelectTrigger className="mt-1" id="subcategory">
                      <SelectValue placeholder="Select a subcategory" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSubcategories.map((subcat) => (
                        <SelectItem key={subcat.id} value={subcat.name}>
                          {subcat.icon} {subcat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Description */}
              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your business, services, and what makes you unique..."
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="mt-1 min-h-32"
                  required
                />
              </div>

              {/* Address */}
              <div>
                <Label htmlFor="address">Address *</Label>
                <div className="relative mt-1">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Textarea
                    id="address"
                    placeholder="Full business address"
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    className="pl-10 min-h-20"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <Label htmlFor="phone">Phone Number (Optional)</Label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+254 700 000 000"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Website */}
              <div>
                <Label htmlFor="website">Website (Optional)</Label>
                <div className="relative mt-1">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://www.yourbusiness.com"
                    value={formData.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Hours */}
              <div>
                <Label htmlFor="hours">Business Hours *</Label>
                <div className="relative mt-1">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="hours"
                    placeholder="e.g., Mon-Fri: 9:00 AM - 6:00 PM"
                    value={formData.hours}
                    onChange={(e) => handleChange('hours', e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {/* Business Image */}
              <div>
                <Label htmlFor="image">Business Photo (Optional)</Label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-400 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600 mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-semibold border-l-4 border-red-600"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Business Listing'}
                </Button>
                <p className="text-sm text-gray-500 text-center mt-4">
                  Your listing will be reviewed before going live
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddBusinessPage;
