import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

const TechnicalIssues = ({ data }) => {
  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'عالية':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'متوسطة':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return <Info className="h-4 w-4 text-blue-600" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'عالية':
        return 'bg-red-100 text-red-800';
      case 'متوسطة':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'يحتاج إصلاح':
        return 'bg-red-100 text-red-800';
      case 'يحتاج تحسين':
        return 'bg-yellow-100 text-yellow-800';
      case 'مكتمل':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          المشاكل التقنية المحددة
          <Badge variant="destructive">{data.filter(item => item.severity === 'عالية').length} عالية الأولوية</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((issue, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                {getSeverityIcon(issue.severity)}
                <div>
                  <h4 className="font-medium">{issue.issue}</h4>
                  <p className="text-sm text-muted-foreground">{issue.impact}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getSeverityColor(issue.severity)}>
                  {issue.severity}
                </Badge>
                <Badge className={getStatusColor(issue.status)}>
                  {issue.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TechnicalIssues;
