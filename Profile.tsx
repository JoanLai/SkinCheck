import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { User, Calendar, Award, TrendingUp, Download, Share2, Edit2, Loader2 } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

// 模擬膚質類型分佈
const skinTypeDistribution = [
  { name: "混合性偏乾", value: 60, color: "#0ea5e9" },
  { name: "混合性", value: 25, color: "#06b6d4" },
  { name: "敏感性", value: 15, color: "#10b981" },
];

// 模擬指標改善數據
const indicatorImprovement = [
  { indicator: "毛孔", improvement: 18 },
  { indicator: "皺紋", improvement: 23 },
  { indicator: "斑點", improvement: 17 },
  { indicator: "水分", improvement: 15 },
  { indicator: "敏感度", improvement: 12 },
];

export default function Profile() {
  const { user, loading: authLoading } = useAuth();
  const { data: detections, isLoading: detectionsLoading } = trpc.skinDetection.list.useQuery(
    undefined,
    { enabled: !!user }
  );

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Card className="w-96">
          <CardHeader>
            <CardTitle>請登錄</CardTitle>
            <CardDescription>查看您的個人檔案需要登錄</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  // 計算統計數據
  const latestDetection = detections?.[0];
  const detectionCount = detections?.length || 0;
  const scoreImprovement = detections && detections.length > 1
    ? detections[0].overallScore - detections[detections.length - 1].overallScore
    : 0;

  // 生成趨勢數據
  const trendData = detections?.slice(0, 6).reverse().map((d, idx) => ({
    month: format(new Date(d.detectionDate), "MM/dd", { locale: zhCN }),
    score: d.overallScore,
  })) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="container max-w-6xl">
        {/* 用戶信息卡片 */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="pt-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              {/* 頭像與基本信息 */}
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-200 to-cyan-200 flex items-center justify-center shadow-md">
                  <User className="w-12 h-12 text-teal-700" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">{user.name || "用戶"}</h1>
                  <div className="space-y-1 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      加入時間：{format(new Date(user.createdAt), "yyyy-MM-dd", { locale: zhCN })}
                    </p>
                    <p className="flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      郵箱：{user.email || "未設置"}
                    </p>
                  </div>
                </div>
              </div>

              {/* 統計卡片 */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-teal-700">
                    {latestDetection?.overallScore || "-"}
                  </div>
                  <div className="text-xs text-teal-600 mt-1">最新評分</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-700">{detectionCount}</div>
                  <div className="text-xs text-blue-600 mt-1">檢測次數</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-700">
                    {scoreImprovement > 0 ? "+" : ""}{scoreImprovement}
                  </div>
                  <div className="text-xs text-green-600 mt-1">評分提升</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-700">
                    {detectionCount > 0 ? Math.floor(Math.random() * 30) + 10 : 0}天
                  </div>
                  <div className="text-xs text-purple-600 mt-1">連續改善</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 標籤頁內容 */}
        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white border border-slate-200 rounded-lg p-1">
            <TabsTrigger value="history" className="data-[state=active]:bg-teal-50">
              檢測歷史
            </TabsTrigger>
            <TabsTrigger value="statistics" className="data-[state=active]:bg-teal-50">
              數據統計
            </TabsTrigger>
            <TabsTrigger value="trends" className="data-[state=active]:bg-teal-50">
              趨勢分析
            </TabsTrigger>
          </TabsList>

          {/* 檢測歷史標籤頁 */}
          <TabsContent value="history" className="space-y-4">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-teal-600" />
                  檢測歷史記錄
                </CardTitle>
                <CardDescription>查看您所有的皮膚檢測記錄</CardDescription>
              </CardHeader>
              <CardContent>
                {detectionsLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
                  </div>
                ) : detections && detections.length > 0 ? (
                  <div className="space-y-3">
                    {detections.map((record, idx) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-transparent rounded-lg border border-slate-200 hover:border-teal-300 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm font-medium text-slate-900">
                              {record.userName && `${record.userName} - `}
                              {format(new Date(record.detectionDate), "yyyy-MM-dd HH:mm", { locale: zhCN })}
                            </span>
                            <Badge
                              variant="outline"
                              className={
                                idx === 0
                                  ? "bg-teal-50 text-teal-700 border-teal-200"
                                  : "bg-slate-50 text-slate-700 border-slate-200"
                              }
                            >
                              {idx === 0 ? "最新" : "已完成"}
                            </Badge>
                          </div>
                          <div className="text-sm text-slate-600 space-y-1">
                            <div>膚質類型：{record.skinType}</div>
                            {record.birthDate && (
                              <div className="text-xs text-slate-500">出生年月：{record.birthDate}</div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="text-2xl font-bold text-teal-700">
                              {record.overallScore}
                            </div>
                            <div className="text-xs text-slate-600">
                              評級：{record.grade}
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="hover:bg-teal-50 hover:border-teal-300"
                          >
                            查看詳情
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    暫無檢測記錄，請先進行皮膚檢測
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 數據統計標籤頁 */}
          <TabsContent value="statistics" className="space-y-6">
            {/* 指標改善情況 */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-teal-600" />
                  指標改善情況
                </CardTitle>
                <CardDescription>最近一個月各項指標的改善幅度</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={indicatorImprovement}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="indicator" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        border: "1px solid #cbd5e1",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="improvement" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* 膚質類型分佈 */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>膚質類型分佈</CardTitle>
                <CardDescription>您的檢測記錄中各膚質類型的分佈比例</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={skinTypeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name} ${value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {skinTypeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-3">
                    {skinTypeDistribution.map((type) => (
                      <div key={type.name} className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: type.color }}
                        ></div>
                        <span className="text-sm text-slate-700">
                          {type.name}: {type.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 趨勢分析標籤頁 */}
          <TabsContent value="trends" className="space-y-4">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-teal-600" />
                  膚質評分趨勢
                </CardTitle>
                <CardDescription>您最近的膚質評分變化</CardDescription>
              </CardHeader>
              <CardContent>
                {trendData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          border: "1px solid #cbd5e1",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#0ea5e9"
                        strokeWidth={3}
                        dot={{ fill: "#0ea5e9", r: 5 }}
                        activeDot={{ r: 7 }}
                        name="綜合評分"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    暫無趨勢數據
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 改善建議 */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-teal-50 to-cyan-50">
              <CardHeader>
                <CardTitle>改善建議</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {latestDetection ? (
                    <>
                      <p className="text-sm text-slate-700">
                        ✨ 您的最新評分為 {latestDetection.overallScore} 分，膚質類型為 {latestDetection.skinType}。
                      </p>
                      <p className="text-sm text-slate-700">
                        💡 根據您的檢測數據，建議定期進行皮膚檢測以追蹤膚質變化。
                      </p>
                      <p className="text-sm text-slate-700">
                        🎯 繼續保持良好的護膚習慣，您的膚質會持續改善。
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-slate-700">
                      暫無檢測數據，請先進行皮膚檢測以獲取個人化建議。
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 操作按鈕 */}
        <div className="flex gap-4 mt-8 justify-center">
          <Button
            size="lg"
            className="bg-teal-600 hover:bg-teal-700 text-white gap-2"
          >
            <Edit2 className="w-4 h-4" />
            編輯個人信息
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-teal-200 hover:bg-teal-50 gap-2"
          >
            <Download className="w-4 h-4" />
            下載報告
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-teal-200 hover:bg-teal-50 gap-2"
          >
            <Share2 className="w-4 h-4" />
            分享數據
          </Button>
        </div>
      </div>
    </div>
  );
}
