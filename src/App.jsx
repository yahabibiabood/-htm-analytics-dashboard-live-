import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  AlertTriangle,
  FileText,
  Download,
  RefreshCw
} from 'lucide-react';

import MetricsCard from './components/MetricsCard';
import KeywordTable from './components/KeywordTable';
import { TrafficChart, CategoryChart, CompetitorChart } from './components/Charts';
import TechnicalIssues from './components/TechnicalIssues';
import ActionPlan from './components/ActionPlan';
import CompetitorAnalysis from './components/CompetitorAnalysis';

import {
  keywordData,
  competitorData,
  performanceMetrics,
  trafficTrend,
  categoryPerformance,
  technicalIssues,
  actionPlan
} from './data/analyticsData';

import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString('ar-SA'));

  const handleRefresh = () => {
    setLastUpdated(new Date().toLocaleString('ar-SA'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                HTM Analytics Dashboard
              </h1>
              <p className="text-lg text-gray-600">
                تحليل شامل لأداء مدونة ومتجر HTM.sa
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={handleRefresh} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 ml-2" />
                تحديث البيانات
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 ml-2" />
                تصدير التقرير
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>آخر تحديث: {lastUpdated}</span>
            <Badge variant="secondary">البيانات محدثة</Badge>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              نظرة عامة
            </TabsTrigger>
            <TabsTrigger value="keywords" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              الكلمات المفتاحية
            </TabsTrigger>
            <TabsTrigger value="competitors" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              المنافسون
            </TabsTrigger>
            <TabsTrigger value="technical" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              المشاكل التقنية
            </TabsTrigger>
            <TabsTrigger value="action-plan" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              خطة العمل
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {performanceMetrics.map((metric, index) => (
                <MetricsCard key={index} {...metric} />
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <TrafficChart data={trafficTrend} />
              <CategoryChart data={categoryPerformance} />
            </div>

            {/* Quick Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  الرؤى السريعة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">أداء جيد</h4>
                    <p className="text-sm text-green-700">
                      كلمة "مروحة سقف" تحقق أداءً ممتازاً بـ 135 زيارة شهرياً
                    </p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2">يحتاج تحسين</h4>
                    <p className="text-sm text-yellow-700">
                      متوسط الموضع 6.2 - يمكن تحسينه للوصول للصفحة الأولى
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">فرصة نمو</h4>
                    <p className="text-sm text-blue-700">
                      معدل التحويل 2.3% يمكن زيادته بتحسين تجربة المستخدم
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Keywords Tab */}
          <TabsContent value="keywords" className="space-y-6">
            <KeywordTable data={keywordData} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>أفضل الكلمات المفتاحية أداءً</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {keywordData.slice(0, 5).map((keyword, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded">
                        <span className="font-medium">{keyword.keyword}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">#{keyword.position}</Badge>
                          <span className="text-sm text-muted-foreground">{keyword.traffic} زيارة</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>فرص التحسين</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {keywordData
                      .filter(k => k.position > 5 && k.volume > 1000)
                      .slice(0, 5)
                      .map((keyword, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded">
                          <span className="font-medium">{keyword.keyword}</span>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-yellow-100 text-yellow-800">#{keyword.position}</Badge>
                            <span className="text-sm text-muted-foreground">{keyword.volume.toLocaleString()} بحث</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Competitors Tab */}
          <TabsContent value="competitors" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CompetitorChart data={competitorData} />
              <Card>
                <CardHeader>
                  <CardTitle>ملخص المنافسة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">الوضع الحالي</h4>
                      <p className="text-sm text-blue-700">
                        HTM.sa يحتاج لتعزيز موقعه في السوق أمام منافسين أقوياء مثل HEX.sa
                      </p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">نقاط القوة</h4>
                      <p className="text-sm text-green-700">
                        تخصص في المراوح، أسعار تنافسية، خدمة عملاء جيدة
                      </p>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <h4 className="font-semibold text-yellow-800 mb-2">الفرص</h4>
                      <p className="text-sm text-yellow-700">
                        تطوير أدوات مساعدة مثل حاسبة CFM، تحسين المحتوى التقني
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <CompetitorAnalysis data={competitorData} />
          </TabsContent>

          {/* Technical Issues Tab */}
          <TabsContent value="technical" className="space-y-6">
            <TechnicalIssues data={technicalIssues} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600">مشاكل عالية الأولوية</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {technicalIssues
                      .filter(issue => issue.severity === 'عالية')
                      .map((issue, index) => (
                        <div key={index} className="p-3 border-l-4 border-red-500 bg-red-50">
                          <h4 className="font-medium text-red-800">{issue.issue}</h4>
                          <p className="text-sm text-red-600">{issue.impact}</p>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>التوصيات الفورية</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded">
                      <h4 className="font-medium text-blue-800">1. ربط أدوات التحليل</h4>
                      <p className="text-sm text-blue-600">ربط Google Analytics و Search Console فوراً</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded">
                      <h4 className="font-medium text-blue-800">2. إصلاح الأكواد</h4>
                      <p className="text-sm text-blue-600">معالجة مشاكل JavaScript و CSS</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded">
                      <h4 className="font-medium text-blue-800">3. تحسين السرعة</h4>
                      <p className="text-sm text-blue-600">تحسين سرعة تحميل الصفحات</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Action Plan Tab */}
          <TabsContent value="action-plan" className="space-y-6">
            <ActionPlan data={actionPlan} />
            
            <Card>
              <CardHeader>
                <CardTitle>الخطوات التالية المقترحة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-2">الأسبوع القادم</h4>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>• ربط Google Analytics</li>
                      <li>• ربط Search Console</li>
                      <li>• تدقيق تقني شامل</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2">الشهر القادم</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• إصلاح المشاكل التقنية</li>
                      <li>• تحسين المحتوى الحالي</li>
                      <li>• إنشاء محتوى جديد</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">الأشهر القادمة</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• تفعيل التسويق الرقمي</li>
                      <li>• بناء الروابط</li>
                      <li>• مراقبة الأداء</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;
