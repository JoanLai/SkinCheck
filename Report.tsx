import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Download, Share2, AlertTriangle, CheckCircle, Droplets, Sun, Search, Info, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "wouter";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line, AreaChart, Area } from 'recharts';
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

export default function Report() {
  // Mock data for demonstration
  const overallScore = 82;
  const skinAge = 26;
  const realAge = 28;
  const [activeTab, setActiveTab] = useState("pores");
  
  const radarData = [
    { subject: '毛孔', A: 85, fullMark: 100, description: "毛孔細緻度良好，僅鼻翼兩側輕微粗大" },
    { subject: '紋理', A: 78, fullMark: 100, description: "皮膚平滑度中等，需加強去角質" },
    { subject: '皺紋', A: 90, fullMark: 100, description: "皺紋極少，眼周有輕微細紋" },
    { subject: '斑點', A: 70, fullMark: 100, description: "表面斑點少，但深層有潛在色素" },
    { subject: '水分', A: 65, fullMark: 100, description: "兩頰含水量偏低，需加強保濕" },
    { subject: '敏感度', A: 92, fullMark: 100, description: "皮膚屏障健康，無明顯泛紅" },
  ];

  const detailData = [
    { name: '額頭', value: 80, fill: "var(--chart-1)" },
    { name: '左臉頰', value: 75, fill: "var(--chart-2)" },
    { name: '右臉頰', value: 72, fill: "var(--chart-3)" },
    { name: '鼻子', value: 60, fill: "var(--chart-4)" },
    { name: '下巴', value: 85, fill: "var(--chart-5)" },
  ];

  const trendData = [
    { month: '1月', score: 75 },
    { month: '2月', score: 78 },
    { month: '3月', score: 76 },
    { month: '4月', score: 80 },
    { month: '5月', score: 82 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">膚質分析報告</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            檢測時間：2026-01-30 10:30 AM
            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
              最新
            </span>
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 hover:bg-primary/5 hover:text-primary transition-colors">
            <Share2 className="w-4 h-4" /> 分享
          </Button>
          <Button variant="outline" className="gap-2 hover:bg-primary/5 hover:text-primary transition-colors">
            <Download className="w-4 h-4" /> 下載 PDF
          </Button>
          <Link href="/scan">
            <Button className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">重新檢測</Button>
          </Link>
        </div>
      </div>

      {/* Summary Cards with Interactive Elements */}
      <div className="grid md:grid-cols-3 gap-6">
        <HoverCard>
          <HoverCardTrigger asChild>
            <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20 cursor-help transition-all hover:shadow-md hover:border-primary/40">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1 flex items-center gap-1">
                    綜合評分 <Info className="w-3 h-3" />
                  </p>
                  <div className="text-4xl font-bold text-primary">{overallScore}</div>
                  <p className="text-xs text-primary/80 mt-1">超越 75% 同齡用戶</p>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-primary/30 flex items-center justify-center text-xl font-bold text-primary relative">
                  <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-primary transition-all duration-1000 ease-out"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray={`${overallScore}, 100`}
                    />
                  </svg>
                  A
                </div>
              </CardContent>
            </Card>
          </HoverCardTrigger>
          <HoverCardContent className="w-80">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">評分說明</h4>
              <p className="text-sm text-muted-foreground">
                綜合評分基於六大維度指標加權計算。您的膚質狀況整體優良，主要優勢在於敏感度低與皺紋少。
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>

        <Card className="transition-all hover:shadow-md hover:border-primary/40">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">肌膚年齡</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-foreground">{skinAge}</span>
                <span className="text-sm text-muted-foreground">歲</span>
              </div>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> 比實際年齡年輕 {realAge - skinAge} 歲
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="transition-all hover:shadow-md hover:border-primary/40">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">膚質類型</p>
              <div className="text-2xl font-bold text-foreground">混合性偏乾</div>
              <p className="text-xs text-muted-foreground mt-1">T字部位易出油，兩頰乾燥</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <Droplets className="w-6 h-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Interactive Radar Chart */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>六維度分析</CardTitle>
            <CardDescription>點擊圖表區域查看詳細說明</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="我的膚質"
                  dataKey="A"
                  stroke="var(--primary)"
                  fill="var(--primary)"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-popover border border-border p-3 rounded-lg shadow-lg">
                          <p className="font-bold text-primary">{data.subject}: {data.A}</p>
                          <p className="text-xs text-muted-foreground mt-1 max-w-[150px]">{data.description}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Detailed Analysis Tabs with Charts */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>詳細指標分析</CardTitle>
            <CardDescription>切換標籤查看不同維度的詳細數據</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="pores">毛孔</TabsTrigger>
                <TabsTrigger value="wrinkles">皺紋</TabsTrigger>
                <TabsTrigger value="spots">斑點</TabsTrigger>
                <TabsTrigger value="moisture">水分</TabsTrigger>
              </TabsList>
              
              <TabsContent value="pores" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className="w-full md:w-1/3 aspect-square rounded-lg bg-secondary overflow-hidden shrink-0 relative group">
                    <img src="/images/feature-pore.jpg" alt="Pore Analysis" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <Search className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                  <div className="space-y-4 flex-1 w-full">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        毛孔細緻度
                        <span className="text-sm font-normal text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">良好</span>
                      </h3>
                      <span className="text-2xl font-bold text-primary">85<span className="text-sm text-muted-foreground font-normal">/100</span></span>
                    </div>
                    <Progress value={85} className="h-2" />
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      您的毛孔狀況整體良好，主要集中在鼻翼兩側有輕微粗大現象。這通常是由於皮脂分泌旺盛導致的。建議加強T字部位的清潔與控油，每週使用一次深層清潔面膜。
                    </p>
                    
                    <div className="h-[180px] w-full mt-4">
                      <p className="text-xs font-medium text-muted-foreground mb-2">各區域毛孔狀況評分</p>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={detailData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
                          <XAxis type="number" domain={[0, 100]} hide />
                          <YAxis dataKey="name" type="category" width={50} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                          <Tooltip 
                            cursor={{ fill: 'var(--secondary)' }}
                            contentStyle={{ 
                              backgroundColor: 'var(--popover)', 
                              borderColor: 'var(--border)',
                              borderRadius: 'var(--radius)',
                              color: 'var(--popover-foreground)'
                            }}
                          />
                          <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20} animationDuration={1500} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="wrinkles" className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-center gap-2 text-amber-500 mb-2 bg-amber-50 p-3 rounded-lg border border-amber-100">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="font-medium">注意：眼周細紋有增加趨勢</span>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-muted-foreground mb-4">
                      檢測顯示眼角與法令紋區域有輕微紋路。這可能與近期熬夜或表情習慣有關。建議使用含視黃醇或胜肽成分的眼霜，並注意眼部休息。
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span>眼下細紋：輕度</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span>魚尾紋：無明顯</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span>法令紋：輕度</span>
                      </li>
                    </ul>
                  </div>
                  <div className="h-[200px] bg-secondary/30 rounded-lg p-4">
                    <p className="text-xs font-medium text-muted-foreground mb-2">膚質評分趨勢</p>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="month" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                        <YAxis domain={[60, 100]} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'var(--popover)', 
                            borderColor: 'var(--border)',
                            borderRadius: 'var(--radius)',
                            color: 'var(--popover-foreground)'
                          }}
                        />
                        <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="spots" className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-center gap-2 text-green-600 mb-2 bg-green-50 p-3 rounded-lg border border-green-100">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">狀態優秀：表面斑點極少</span>
                </div>
                <div className="flex gap-6">
                  <div className="w-1/3 aspect-square rounded-lg bg-secondary overflow-hidden relative">
                     <img src="/images/feature-pigmentation.jpg" alt="Pigmentation Analysis" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-muted-foreground mb-4">
                      您的皮膚表面淨白度很高，但UV檢測顯示深層有少量潛在色素沉澱。請繼續保持防曬習慣，預防未來斑點浮現。
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-secondary/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">表面斑點</p>
                        <p className="text-xl font-bold text-foreground">少</p>
                      </div>
                      <div className="bg-secondary/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">潛在斑點</p>
                        <p className="text-xl font-bold text-foreground">中等</p>
                      </div>
                      <div className="bg-secondary/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">紫外線傷害</p>
                        <p className="text-xl font-bold text-foreground">輕微</p>
                      </div>
                      <div className="bg-secondary/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">膚色均勻度</p>
                        <p className="text-xl font-bold text-foreground">高</p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="moisture" className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-center gap-2 text-blue-500 mb-2 bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <Droplets className="w-5 h-5" />
                  <span className="font-medium">需加強：兩頰水分不足</span>
                </div>
                <p className="text-muted-foreground">
                  T字部位油水平衡尚可，但U字部位（兩頰）含水量偏低（65%）。建議早晚使用保濕精華，並搭配鎖水乳霜。
                </p>
                <div className="h-[200px] w-full mt-4">
                  <p className="text-xs font-medium text-muted-foreground mb-2">臉部各區水分含量 (%)</p>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={detailData}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="name" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                      <YAxis domain={[0, 100]} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'var(--popover)', 
                          borderColor: 'var(--border)',
                          borderRadius: 'var(--radius)',
                          color: 'var(--popover-foreground)'
                        }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Expandable Recommendations */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-6">個人化護理建議</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Collapsible className="group">
            <Card className="border-l-4 border-l-blue-500 h-full transition-all hover:shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    早晨護理
                  </CardTitle>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-9 p-0">
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                      <span className="sr-only">Toggle</span>
                    </Button>
                  </CollapsibleTrigger>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[60px]">1. 清潔：</span>
                    <span className="text-muted-foreground">溫和胺基酸潔面乳</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[60px]">2. 保濕：</span>
                    <span className="text-muted-foreground">玻尿酸保濕精華</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[60px]">3. 防曬：</span>
                    <span className="text-muted-foreground">SPF50+ PA++++ 防曬霜</span>
                  </li>
                </ul>
                <CollapsibleContent className="mt-4 pt-4 border-t text-sm text-muted-foreground animate-in slide-in-from-top-2">
                  <p className="mb-2 font-medium text-foreground">專家提示：</p>
                  <p>早晨清潔不宜過度，保留適度皮脂膜有助於保護肌膚。防曬是抗老最重要的一步，請務必足量使用。</p>
                </CollapsibleContent>
              </CardContent>
            </Card>
          </Collapsible>

          <Collapsible className="group">
            <Card className="border-l-4 border-l-purple-500 h-full transition-all hover:shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Sun className="w-5 h-5 text-purple-500" />
                    晚間修護
                  </CardTitle>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-9 p-0">
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                      <span className="sr-only">Toggle</span>
                    </Button>
                  </CollapsibleTrigger>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[60px]">1. 卸妝：</span>
                    <span className="text-muted-foreground">卸妝油（加強乳化）</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[60px]">2. 精華：</span>
                    <span className="text-muted-foreground">維他命C或煙醯胺精華</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[60px]">3. 鎖水：</span>
                    <span className="text-muted-foreground">神經醯胺修復乳霜</span>
                  </li>
                </ul>
                <CollapsibleContent className="mt-4 pt-4 border-t text-sm text-muted-foreground animate-in slide-in-from-top-2">
                  <p className="mb-2 font-medium text-foreground">專家提示：</p>
                  <p>夜間是肌膚修復的黃金時間，使用功能性成分（如維C、A醇）效果最佳。注意避開眼周敏感區域。</p>
                </CollapsibleContent>
              </CardContent>
            </Card>
          </Collapsible>

          <Collapsible className="group">
            <Card className="border-l-4 border-l-amber-500 h-full transition-all hover:shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Search className="w-5 h-5 text-amber-500" />
                    重點加強
                  </CardTitle>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-9 p-0">
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                      <span className="sr-only">Toggle</span>
                    </Button>
                  </CollapsibleTrigger>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[80px]">每週 1-2 次：</span>
                    <span className="text-muted-foreground">深層清潔泥膜（T字部位）</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[80px]">每週 2-3 次：</span>
                    <span className="text-muted-foreground">保濕面膜（加強補水）</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-foreground min-w-[80px]">生活習慣：</span>
                    <span className="text-muted-foreground">每日飲水 2000cc，減少糖分攝取</span>
                  </li>
                </ul>
                <CollapsibleContent className="mt-4 pt-4 border-t text-sm text-muted-foreground animate-in slide-in-from-top-2">
                  <p className="mb-2 font-medium text-foreground">專家提示：</p>
                  <p>飲食對膚質影響巨大，建議多攝取富含維生素C的水果與抗氧化食物，減少油炸與高糖食物。</p>
                </CollapsibleContent>
              </CardContent>
            </Card>
          </Collapsible>
        </div>
      </section>
    </div>
  );
}
