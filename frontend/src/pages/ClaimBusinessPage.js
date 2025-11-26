import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Upload, FileText, CheckCircle, AlertCircle, Building2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/use-toast';
import { businesses } from '../mockData';

const ClaimBusinessPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const business = businesses.find((b) => b.id === parseInt(id));

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: user?.name || '',
    ownerEmail: user?.email || '',
    ownerPhone: '',
    proofType: '',
    additionalInfo: '',
    documents: []
  });

  const proofOptions = [
    {
      value: 'business_registration',
      label: 'Business Registration Certificate',
      description: 'Official certificate of business registration'
    },
    {
      value: 'tax_certificate',
      label: 'Tax Registration Certificate (KRA PIN)',
      description: 'Kenya Revenue Authority PIN certificate or tax registration'
    },
    {
      value: 'business_permit',
      label: 'Business Permit/License',
      description: 'Valid business operating license'
    },
    {
      value: 'utility_bill',
      label: 'Utility Bill',
      description: 'Recent electricity, water, or phone bill in business name'
    },
    {
      value: 'bank_statement',
      label: 'Bank Statement',
      description: 'Business bank statement showing business name'
    },
    {
      value: 'lease_agreement',
      label: 'Lease Agreement',
      description: 'Property lease or landlord letter for business premises'
    },
    {
      value: 'other',
      label: 'Other Document',
      description: 'Any other proof of business ownership'
    }
  ];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Login Required</CardTitle>
            <CardDescription>
              Please sign in or create an account to claim this business
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/auth" state={{ from: { pathname: `/claim-business/${id}` } }}>
              <Button className="w-full bg-green-600 hover:bg-green-700 border-l-4 border-red-600">
                Sign In / Sign Up
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Business not found</h2>
          <Link to="/businesses">
            <Button variant="outline">Back to listings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, documents: files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.proofType) {
      toast({
        title: 'Proof type required',
        description: 'Please select the type of proof you are submitting',
        variant: 'destructive'
      });
      return;
    }

    if (formData.documents.length === 0) {
      toast({
        title: 'Document required',
        description: 'Please upload at least one proof document',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);

    // In production, this would send the data and files to the backend
    // which would then forward to businesses.afr@gmail.com
    setTimeout(() => {
      toast({
        title: 'Claim submitted successfully!',
        description: 'Your claim request has been sent for review. We will contact you within 2-3 business days.'
      });
      setLoading(false);
      navigate('/');
    }, 2000);
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-green-50 to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to={`/business/${id}`} className="inline-flex items-center text-green-700 hover:text-green-800 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to business page
        </Link>

        <Card className="shadow-xl border-0 mb-6">
          <CardHeader className="bg-green-600 text-white">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8" />
              <div>
                <CardTitle className="text-2xl">Claim Your Business</CardTitle>
                <CardDescription className="text-green-50">
                  {business.name}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Verification Process</h4>
                  <p className="text-sm text-blue-800">
                    Submit proof of business ownership. Your documents will be reviewed by our team and sent to businesses.afr@gmail.com. 
                    We typically respond within 2-3 business days.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Owner Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Your Information</h3>
                
                <div>
                  <Label htmlFor="ownerName">Full Name *</Label>
                  <Input
                    id="ownerName"
                    value={formData.ownerName}
                    onChange={(e) => handleChange('ownerName', e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="ownerEmail">Email Address *</Label>
                  <Input
                    id="ownerEmail"
                    type="email"
                    value={formData.ownerEmail}
                    onChange={(e) => handleChange('ownerEmail', e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="ownerPhone">Phone Number *</Label>
                  <Input
                    id="ownerPhone"
                    type="tel"
                    placeholder="+254 700 000 000"
                    value={formData.ownerPhone}
                    onChange={(e) => handleChange('ownerPhone', e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>
              </div>

              {/* Proof Type Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Type of Proof *</h3>
                <p className="text-sm text-gray-600">Select the type of document you will upload</p>
                
                <RadioGroup value={formData.proofType} onValueChange={(v) => handleChange('proofType', v)}>
                  <div className="space-y-3">
                    {proofOptions.map((option) => (
                      <div key={option.value} className="flex items-start space-x-3 border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                        <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                        <Label htmlFor={option.value} className="cursor-pointer flex-1">
                          <div className="font-medium text-gray-900">{option.label}</div>
                          <div className="text-sm text-gray-600">{option.description}</div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>

              {/* Document Upload */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Upload Documents *</h3>
                <p className="text-sm text-gray-600">
                  Upload clear photos or scans of your proof documents (PDF, JPG, PNG accepted)
                </p>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-400 transition-colors">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <Label htmlFor="documents" className="cursor-pointer">
                    <div className="text-sm text-gray-600 mb-1">
                      Click to upload or drag and drop
                    </div>
                    <div className="text-xs text-gray-500">
                      PDF, JPG, PNG up to 10MB each (Max 5 files)
                    </div>
                  </Label>
                  <Input
                    id="documents"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

                {formData.documents.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700">Selected Files:</h4>
                    {formData.documents.map((file, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        <FileText className="w-4 h-4 text-green-600" />
                        <span>{file.name}</span>
                        <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(1)} KB)</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Information */}
              <div>
                <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                <Textarea
                  id="additionalInfo"
                  placeholder="Any additional details about your ownership or business..."
                  value={formData.additionalInfo}
                  onChange={(e) => handleChange('additionalInfo', e.target.value)}
                  className="mt-1 min-h-24"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-semibold border-l-4 border-red-600"
                  disabled={loading}
                >
                  {loading ? (
                    'Submitting Claim...'
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Submit Claim Request
                    </>
                  )}
                </Button>
                <p className="text-xs text-gray-500 text-center mt-3">
                  Your information will be sent to businesses.afr@gmail.com for verification
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClaimBusinessPage;
