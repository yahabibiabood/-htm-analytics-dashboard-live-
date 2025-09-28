import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';

const CompetitorAnalysis = ({ data }) => {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>تحليل المنافسين</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.map((competitor, index) => (
            <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{competitor.name}</h3>
                  <a 
                    href={`https://${competitor.name}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <Badge variant="outline">{competitor.marketShare}% حصة السوق</Badge>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4">{competitor.description}</p>
              
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    نقاط القوة
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {competitor.strengths.map((strength, idx) => (
                      <Badge key={idx} className="bg-green-100 text-green-800 text-xs">
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-1">
                    <TrendingDown className="h-4 w-4 text-red-600" />
                    نقاط الضعف
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {competitor.weaknesses.map((weakness, idx) => (
                      <Badge key={idx} className="bg-red-100 text-red-800 text-xs">
                        {weakness}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CompetitorAnalysis;
