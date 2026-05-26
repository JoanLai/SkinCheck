import { useRef, useState, useEffect } from "react";
import { Camera, X, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
  onClose: () => void;
}

export default function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setErrorMessage("您的瀏覽器不支持相機功能。請使用 Chrome、Firefox 或 Safari 等現代瀏覽器。");
        setIsLoading(false);
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setIsCameraReady(true);
          setIsLoading(false);
        };
      }
    } catch (error) {
      console.error("無法訪問相機:", error);
      
      let message = "無法訪問相機";
      
      if (error instanceof DOMException) {
        if (error.name === "NotAllowedError") {
          message = "相機權限被拒絕。請按照以下步驟授予權限：\n\n1. 點擊地址欄左側的鎖形圖標\n2. 找到「相機」設置\n3. 選擇「允許」\n4. 刷新頁面後重試";
        } else if (error.name === "NotFoundError") {
          message = "未找到相機設備。請檢查您的設備是否有相機。";
        } else if (error.name === "NotReadableError") {
          message = "相機已被其他應用程序使用。請關閉其他應用後重試。";
        } else if (error.name === "SecurityError") {
          message = "出於安全原因，無法訪問相機。請確保使用 HTTPS 連接。";
        }
      }
      
      setErrorMessage(message);
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const context = canvasRef.current.getContext("2d");
    if (!context) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;

    context.drawImage(videoRef.current, 0, 0);

    const imageData = canvasRef.current.toDataURL("image/jpeg", 0.95);
    setCapturedImage(imageData);
  };

  const confirmCapture = () => {
    if (capturedImage) {
      stopCamera();
      onCapture(capturedImage);
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const retryCamera = () => {
    setErrorMessage(null);
    startCamera();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* 標題 */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Camera className="w-5 h-5" />
            <h2 className="font-semibold">拍攝臉部照片</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 錯誤消息 */}
        {errorMessage && (
          <div className="bg-red-50 border-b border-red-200 px-6 py-4">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-700">
                <p className="font-medium mb-2">相機訪問出錯</p>
                <p className="whitespace-pre-wrap text-xs mb-3">{errorMessage}</p>
                <Button
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white"
                  onClick={retryCamera}
                >
                  重試
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* 相機預覽或拍攝結果 */}
        {!errorMessage && (
          <>
            <div className="relative bg-black aspect-video overflow-hidden">
              {!capturedImage ? (
                <>
                  {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
                      <div className="text-center text-white">
                        <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p>正在啟動相機...</p>
                        <p className="text-xs text-gray-300 mt-2">請允許相機訪問權限</p>
                      </div>
                    </div>
                  )}
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    playsInline
                  />
                  {/* 對焦框 */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border-2 border-teal-400 rounded-lg opacity-50"></div>
                  </div>
                </>
              ) : (
                <img
                  src={capturedImage}
                  alt="Captured"
                  className="w-full h-full object-cover"
                />
              )}
              <canvas ref={canvasRef} className="hidden" />
            </div>

            {/* 操作按鈕 */}
            <div className="bg-slate-50 px-6 py-4 flex gap-3">
              {!capturedImage ? (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 border-slate-300"
                    onClick={onClose}
                  >
                    取消
                  </Button>
                  <Button
                    className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                    onClick={capturePhoto}
                    disabled={!isCameraReady}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    拍照
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 border-slate-300"
                    onClick={retakePhoto}
                  >
                    重新拍攝
                  </Button>
                  <Button
                    className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                    onClick={confirmCapture}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    確認使用
                  </Button>
                </>
              )}
            </div>

            {/* 提示信息 */}
            <div className="bg-blue-50 border-t border-blue-200 px-6 py-3 text-sm text-blue-700">
              <p className="font-medium mb-1">💡 拍攝提示</p>
              <ul className="text-xs space-y-1">
                <li>• 在自然光下拍攝效果最佳</li>
                <li>• 確保臉部正對鏡頭</li>
                <li>• 避免強光或陰影</li>
              </ul>
            </div>
          </>
        )}

        {/* 權限說明 */}
        {errorMessage && (
          <div className="bg-amber-50 border-t border-amber-200 px-6 py-3 text-sm text-amber-700">
            <p className="font-medium mb-2">🔐 如何授予相機權限</p>
            <div className="text-xs space-y-2">
              <p><strong>Chrome/Edge:</strong> 地址欄 → 相機圖標 → 允許</p>
              <p><strong>Firefox:</strong> 地址欄 → 相機圖標 → 允許</p>
              <p><strong>Safari:</strong> 設置 → 隱私 → 相機 → 允許</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
