import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

const ActionPlan = ({ data }) => {
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'عالية':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'متوسطة':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-600" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'عالية':
        return 'bg-red-100 text-red-800';
      case 'متوسطة':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-green-100 text-green-800';
    }
  };

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>خطة العمل المقترحة</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {data.map((phase, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  {getPriorityIcon(phase.priority)}
                  <h3 className="font-semibold text-lg">{phase.phase}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{phase.duration}</Badge>
                  <Badge className={getPriorityColor(phase.priority)}>
                    {phase.priority}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {phase.tasks.map((task, taskIndex) => (
                  <div key={taskIndex} className="flex items-center gap-2 p-2 bg-muted/30 rounded">
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{task}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ActionPlan;
