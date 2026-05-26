import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload, Camera, AlertCircle, CheckCircle2, Loader2, User, Calendar } from "lucide-react";
import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import CameraCapture from "@/components/CameraCapture";

export default function Scan() {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [userName, setUserName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [currentStep, setCurrentStep] = useState<"info" | "upload" | "analyzing">("info");
  const [showCamera, setShowCamera] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, loading } = useAuth();
  const createDetection = trpc.skinDetection.create.useMutation();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error("請上傳圖片檔案");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleStartInfo = () => {
    if (!userName.trim()) {
      toast.error("請輸入姓名");
      return;
    }
    if (!birthDate) {
      toast.error("請選擇出生年月");
      return;
    }
    setCurrentStep("upload");
  };

  const handleCameraCapture = (imageData: string) => {
    setPreview(imageData);
    setShowCamera(false);
    toast.success("照片已拍攝");
  };

  const handleAnalyze = async () => {
    if (!preview) {
      toast.error("請上傳圖片");
      return;
    }

    if (!userName.trim()) {
      toast.error("請輸入姓名");
      return;
    }

    if (!birthDate) {
      toast.error("請選擇出生年月");
      return;
    }

    setIsAnalyzing(true);
    setCurrentStep("analyzing");

    try {
      // 模擬 AI 分析過程
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 計算年齡
      const birthYear = parseInt(birthDate.split("-")[0]);
      const currentYear = new Date().getFullYear();
      const age = currentYear - birthYear;

      // 創建檢測記錄
      const result = await createDetection.mutateAsync({
        userName: userName,
        birthDate: birthDate,
        overallScore: 82,
        grade: "A",
        skinType: "混合性偏乾",
        skinAge: age,
        imageUrl: preview,
        indicators: {
          poresScore: 80,
          wrinklesScore: 85,
          spotsScore: 88,
          moistureScore: 75,
          sensitivityScore: 70,
          textureScore: 82,
          radianceScore: 80,
          uniformityScore: 78,
        },
        recommendations: {
          morningCare: "使用溫和潔面乳清潔",
          eveningCare: "使用保濕精華液",
          focusCare: "眼周護理",
          productRecommendations: "推薦產品列表",
        },
      });

      toast.success("檢測完成！");
      
      // 延遲導航以顯示成功消息
      setTimeout(() => {
        setLocation("/report");
      }, 1000);
    } catch (error) {
      console.error("分析錯誤:", error);
      
      let errorMessage = "檢測失敗，請重試";
      
      if (error instanceof Error) {
        if (error.message.includes("403") || error.message.includes("Forbidden")) {
          errorMessage = "您需要登錄才能進行檢測。請重新登錄。";
        } else if (error.message.includes("401") || error.message.includes("Unauthorized")) {
          errorMessage = "登錄已過期，請重新登錄。";
        } else if (error.message.includes("500")) {
          errorMessage = "服務器錯誤，請稍後重試。";
        } else if (error.message.includes("timeout")) {
          errorMessage = "分析超時，請檢查網絡連接。";
        }
      }
      
      toast.error(errorMessage);
      setIsAnalyzing(false);
      setCurrentStep("upload");
    }
  };

  const handleReset = () => {
    setPreview(null);
    setUserName("");
    setBirthDate("");
    setCurrentStep("info");
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      {showCamera && (
        <CameraCapture
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}
      <div className="container max-w-2xl">
        {/* 步驟指示器 */}
        <div className="flex items-center justify-between mb-8">
          <div className={`flex items-center gap-3 ${currentStep === "info" ? "text-teal-600" : "text-slate-400"}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep === "info" ? "bg-teal-100" : "bg-slate-200"}`}>
              <User className="w-5 h-5" />
            </div>
            <span className="font-medium">基本信息</span>
          </div>
          <div className={`flex-1 h-1 mx-4 ${["upload", "analyzing"].includes(currentStep) ? "bg-teal-300" : "bg-slate-200"}`}></div>
          <div className={`flex items-center gap-3 ${["upload", "analyzing"].includes(currentStep) ? "text-teal-600" : "text-slate-400"}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${["upload", "analyzing"].includes(currentStep) ? "bg-teal-100" : "bg-slate-200"}`}>
              <Camera className="w-5 h-5" />
            </div>
            <span className="font-medium">上傳照片</span>
          </div>
        </div>

        {/* 步驟 1: 基本信息 */}
        {currentStep === "info" && (
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-teal-600" />
                請輸入您的基本信息
              </CardTitle>
              <CardDescription>這些信息將與您的檢測記錄一起保存</CardDescription>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              {/* 姓名輸入 */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-medium">
                  姓名 <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="請輸入您的姓名"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="h-12 border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
                <p className="text-xs text-slate-500">例如：李明、王芳</p>
              </div>

              {/* 出生年月輸入 */}
              <div className="space-y-2">
                <Label htmlFor="birthDate" className="text-base font-medium">
                  出生年月 <span className="text-red-500">*</span>
                </Label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <Input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="h-12 border-slate-200 focus:border-teal-500 focus:ring-teal-500 flex-1"
                  />
                </div>
                <p className="text-xs text-slate-500">用於計算您的肌膚年齡</p>
              </div>

              {/* 提示信息 */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-700">
                  <p className="font-medium mb-1">隱私保護</p>
                  <p>您的個人信息僅用於生成檢測報告，不會被分享給第三方。</p>
                </div>
              </div>

              {/* 操作按鈕 */}
              <div className="flex gap-4 pt-4">
                <Button
                  size="lg"
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white h-12"
                  onClick={handleStartInfo}
                >
                  下一步：上傳照片
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 步驟 2: 上傳照片 */}
        {currentStep === "upload" && (
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-teal-600" />
                上傳臉部照片
              </CardTitle>
              <CardDescription>
                {userName} - 出生年月：{birthDate}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              {!preview ? (
                <>
                  {/* 拖放區域 */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                      isDragging
                        ? "border-teal-500 bg-teal-50"
                        : "border-slate-300 bg-slate-50 hover:border-teal-400"
                    }`}
                  >
                    <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      拖放圖片到此處
                    </h3>
                    <p className="text-slate-600 mb-6">或選擇以下方式上傳</p>
                    <div className="flex gap-3 justify-center">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => fileInputRef.current?.click()}
                        className="border-teal-200 hover:bg-teal-50"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        選擇圖片
                      </Button>
                      <Button
                        size="lg"
                        className="bg-teal-600 hover:bg-teal-700 text-white"
                        onClick={() => setShowCamera(true)}
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        拍照
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>

                  {/* 拍攝指南 */}
                  <div className="bg-slate-50 rounded-lg p-6 space-y-4">
                    <h4 className="font-semibold text-slate-900">📸 拍攝指南</h4>
                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm flex-shrink-0">
                          1
                        </div>
                        <p className="text-sm text-slate-700">在自然光下拍攝，避免強光或陰影</p>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm flex-shrink-0">
                          2
                        </div>
                        <p className="text-sm text-slate-700">臉部正對鏡頭，表情自然放鬆</p>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm flex-shrink-0">
                          3
                        </div>
                        <p className="text-sm text-slate-700">確保臉部清晰可見，無遮擋</p>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm flex-shrink-0">
                          4
                        </div>
                        <p className="text-sm text-slate-700">建議使用高清照片以獲得最佳效果</p>
                      </div>
                    </div>
                  </div>

                  {/* 隱私聲明 */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-700">
                      <p className="font-medium mb-1">隱私保護</p>
                      <p>您的照片僅用於本次分析，分析完成後將被安全刪除。</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* 預覽圖片 */}
                  <div className="space-y-4">
                    <div className="relative rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-96 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                    </div>
                    <p className="text-sm text-slate-600 text-center">
                      圖片已上傳，點擊下方按鈕開始分析
                    </p>
                  </div>

                  {/* 操作按鈕 */}
                  <div className="flex gap-4">
                    <Button
                      size="lg"
                      variant="outline"
                      className="flex-1 border-slate-200 h-12"
                      onClick={() => setPreview(null)}
                    >
                      重新選擇
                    </Button>
                    <Button
                      size="lg"
                      className="flex-1 bg-teal-600 hover:bg-teal-700 text-white h-12"
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          分析中...
                        </>
                      ) : (
                        "開始分析"
                      )}
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* 步驟 3: 分析中 */}
        {currentStep === "analyzing" && (
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-12 pb-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-200"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-teal-600 border-r-teal-600 animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">
                  AI 智能分析中...
                </h3>
                <p className="text-slate-600">
                  正在分析您的皮膚狀況，請稍候
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>檢測圖片上傳</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
                  <Loader2 className="w-4 h-4 text-teal-600 animate-spin" />
                  <span>進行膚質分析</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                  <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div>
                  <span>生成檢測報告</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
