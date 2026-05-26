import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Activity, ShieldCheck, Zap, Search, Camera, FileText } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 to-accent/10 border border-border/50 shadow-sm">
        <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
          <div className="space-y-6 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-primary/20 text-primary text-sm font-medium shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI 智能驅動分析
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
              科學護膚，從<span className="text-primary">精準檢測</span>開始
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              結合多光譜成像與AI深度學習技術，深入分析8大肌膚指標，為您提供醫療級的膚質檢測報告與個人化護理建議。
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/scan">
                <Button size="lg" className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                  立即開始檢測 <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="bg-white/50 backdrop-blur-sm hover:bg-white/80">
                了解技術原理
              </Button>
            </div>
          </div>
          
          <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663324537625/hjofjlzWFizCPWCv.jpg" 
              alt="AI Skin Analysis" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
            
            {/* Floating UI Elements */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 animate-in slide-in-from-bottom-10 duration-700 delay-300">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-foreground">分析進度</span>
                <span className="text-xs font-mono text-primary">98% 完成</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[98%] rounded-full"></div>
              </div>
              <div className="flex justify-between mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Search className="w-3 h-3" /> 毛孔檢測</span>
                <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> 紋理分析</span>
                <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> 斑點識別</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      </section>

      {/* Features Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">全方位肌膚分析</h2>
            <p className="text-muted-foreground mt-1">透過8大核心指標，全面掌握肌膚健康狀況</p>
          </div>
          <Button variant="ghost" className="hidden md:flex gap-2 text-primary">
            查看所有指標 <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
            <div className="h-48 overflow-hidden relative">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663324537625/qkOgpoRyeEFDAAwV.jpg" 
                alt="Pore Analysis" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-medium">深入毛囊層次分析</span>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Search className="w-5 h-5" />
                </div>
                毛孔與清潔度
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                計算毛孔數量、大小與分布密度，精準判斷出油狀況與清潔卸妝是否徹底。
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
            <div className="h-48 overflow-hidden relative">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663324537625/XrqwrLrWyyfKYbHd.jpg" 
                alt="Wrinkle Analysis" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-medium">精確測量紋路深度</span>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Activity className="w-5 h-5" />
                </div>
                紋理與老化
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                量測皺紋長度、深度與數量，分析皮膚粗糙度，綜合評估肌膚年齡與彈性。
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
            <div className="h-48 overflow-hidden relative">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663324537625/sFQMViFTPBnxCrvi.jpg" 
                alt="Pigmentation Analysis" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-medium">預測潛在色素沉澱</span>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                斑點與敏感度
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                識別表面與潛在斑點，檢測泛紅區域與血管狀況，提早預防色素沉澱與敏感問題。
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-secondary/30 rounded-3xl p-8 md:p-12 border border-border/50">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">簡單三步，開啟科學護膚</h2>
          <p className="text-muted-foreground text-lg">無需昂貴儀器，透過手機鏡頭即可獲得專業級膚質檢測報告</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent border-t border-dashed border-primary/50 z-0"></div>

          <div className="relative z-10 flex flex-col items-center text-center group">
            <div className="w-24 h-24 rounded-full bg-white border-4 border-secondary shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:border-primary/50">
              <Camera className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">1. 拍攝/上傳照片</h3>
            <p className="text-muted-foreground">在自然光下拍攝清晰的臉部照片，或上傳現有照片。</p>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center group">
            <div className="w-24 h-24 rounded-full bg-white border-4 border-secondary shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:border-primary/50">
              <Zap className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">2. AI 智能分析</h3>
            <p className="text-muted-foreground">系統自動識別面部特徵，進行多維度數據分析與比對。</p>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center group">
            <div className="w-24 h-24 rounded-full bg-white border-4 border-secondary shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:border-primary/50">
              <FileText className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">3. 獲取專業報告</h3>
            <p className="text-muted-foreground">查看詳細的膚質分析報告與個人化護膚建議。</p>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <Link href="/scan">
            <Button size="lg" className="px-8 py-6 text-lg shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all">
              免費體驗 AI 檢測
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
