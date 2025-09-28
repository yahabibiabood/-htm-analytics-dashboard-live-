import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

const KeywordTable = ({ data }) => {
  const getPositionColor = (position) => {
    if (position <= 3) return 'bg-green-100 text-green-800';
    if (position <= 10) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getDifficultyColor = (difficulty) => {
    if (difficulty <= 5) return 'bg-green-100 text-green-800';
    if (difficulty <= 10) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          أداء الكلمات المفتاحية
          <Badge variant="secondary">{data.length} كلمة</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-right p-2 font-medium">الكلمة المفتاحية</th>
                <th className="text-center p-2 font-medium">الموضع</th>
                <th className="text-center p-2 font-medium">حركة المرور</th>
                <th className="text-center p-2 font-medium">النسبة %</th>
                <th className="text-center p-2 font-medium">حجم البحث</th>
                <th className="text-center p-2 font-medium">الصعوبة</th>
                <th className="text-center p-2 font-medium">الرابط</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index} className="border-b hover:bg-muted/50 transition-colors">
                  <td className="p-2 font-medium">{item.keyword}</td>
                  <td className="p-2 text-center">
                    <Badge className={getPositionColor(item.position)}>
                      #{item.position}
                    </Badge>
                  </td>
                  <td className="p-2 text-center font-medium">{item.traffic}</td>
                  <td className="p-2 text-center">{item.trafficPercent}%</td>
                  <td className="p-2 text-center">{item.volume.toLocaleString()}</td>
                  <td className="p-2 text-center">
                    <Badge className={getDifficultyColor(item.difficulty)}>
                      {item.difficulty}%
                    </Badge>
                  </td>
                  <td className="p-2 text-center">
                    <a 
                      href={`https://${item.url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      عرض
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default KeywordTable;
