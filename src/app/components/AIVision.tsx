import React, { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Camera, Ruler, Footprints, Armchair,
  Play, StopCircle, AlertCircle, CheckCircle2,
  RotateCcw, Video, VideoOff, Loader2,
} from "lucide-react";
import {
  PoseLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

// ─────────────────────────────────────────────
// 骨骼偵測核心（對應 Python 版本邏輯）
// ─────────────────────────────────────────────

const SIDE_CONNECTIONS_LEFT = [
  [0, 11], [11, 13], [13, 15],
  [11, 23], [23, 25], [25, 27],
  [27, 29], [27, 31],
] as const;

const SIDE_CONNECTIONS_RIGHT = [
  [0, 12], [12, 14], [14, 16],
  [12, 24], [24, 26], [26, 28],
  [28, 30], [28, 32],
] as const;

function kneeAngleDeg(
  hip: { x: number; y: number },
  knee: { x: number; y: number },
  ankle: { x: number; y: number }
): number {
  const v1x = hip.x - knee.x, v1y = hip.y - knee.y;
  const v2x = ankle.x - knee.x, v2y = ankle.y - knee.y;
  const n1 = Math.hypot(v1x, v1y), n2 = Math.hypot(v2x, v2y);
  if (n1 < 1e-6 || n2 < 1e-6) return 0;
  const cosT = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (n1 * n2)));
  return (Math.acos(cosT) * 180) / Math.PI;
}

function pickSide(lm: { visibility?: number }[]): "left" | "right" {
  const leftIdx = [11, 13, 15, 23, 25, 27, 29, 31];
  const rightIdx = [12, 14, 16, 24, 26, 28, 30, 32];
  const lv = leftIdx.reduce((s, i) => s + (lm[i]?.visibility ?? 0), 0) / leftIdx.length;
  const rv = rightIdx.reduce((s, i) => s + (lm[i]?.visibility ?? 0), 0) / rightIdx.length;
  return lv >= rv ? "left" : "right";
}

function calcPoseAngle(lm: { x: number; y: number; visibility?: number }[]): number {
  const la = kneeAngleDeg(lm[23], lm[25], lm[27]);
  const ra = kneeAngleDeg(lm[24], lm[26], lm[28]);
  const lv = Math.min(lm[23].visibility ?? 0, lm[25].visibility ?? 0, lm[27].visibility ?? 0);
  const rv = Math.min(lm[24].visibility ?? 0, lm[26].visibility ?? 0, lm[28].visibility ?? 0);
  const angles: number[] = [];
  if (lv > 0.4) angles.push(la);
  if (rv > 0.4) angles.push(ra);
  return angles.length ? angles.reduce((a, b) => a + b) / angles.length : (la + ra) / 2;
}

// ─────────────────────────────────────────────
// 前端 STS 狀態機（對應 Python StsSession）
// ─────────────────────────────────────────────

interface RepRecord {
  repNumber: number;
  durationSeconds: number;
  maxKneeAngleUp: number;
  minKneeAngleDown: number;
  averageAngle: number;
}

interface StsState {
  counter: number;
  stage: "up" | "down";
  elapsed: number;
  targetReps: number;
  completed: boolean;
  kneeAngle: number;
  running: boolean;
  repsData: RepRecord[];
}

class StsSession {
  targetReps: number;
  counter = 0;
  stage: "up" | "down" = "down";
  startTime: number | null = null;
  elapsed = 0;
  completed = false;
  repsData: RepRecord[] = [];
  private curRepStart: number | null = null;
  private curAngles: number[] = [];
  private curMaxUp = 0;
  private curMinDown = Infinity;

  constructor(targetReps = 5) {
    this.targetReps = targetReps;
  }

  process(angle: number, hipY: number): StsState {
    if (this.completed) return this.snapshot(angle);

    if (angle > 160 && this.stage === "down") {
      this.stage = "up";
      if (this.counter === 0) this.startTime = Date.now();
      this.curRepStart = Date.now();
      this.curAngles = [angle];
      this.curMaxUp = angle;
      this.curMinDown = Infinity;
      this.counter += 1;
    } else if (angle < 100 && hipY > 0.6 && this.stage === "up") {
      this.stage = "down";
      if (this.curRepStart !== null) {
        const dur = (Date.now() - this.curRepStart) / 1000;
        this.repsData.push({
          repNumber: this.counter,
          durationSeconds: Math.round(dur * 100) / 100,
          maxKneeAngleUp: Math.round(this.curMaxUp * 10) / 10,
          minKneeAngleDown: Math.round((this.curMinDown === Infinity ? 0 : this.curMinDown) * 10) / 10,
          averageAngle: this.curAngles.length
            ? Math.round((this.curAngles.reduce((a, b) => a + b) / this.curAngles.length) * 10) / 10
            : 0,
        });
        this.curRepStart = null;
      }
    } else {
      if (this.stage === "up") {
        this.curMaxUp = Math.max(this.curMaxUp, angle);
        this.curAngles.push(angle);
      } else if (this.stage === "down" && this.curRepStart !== null) {
        this.curMinDown = Math.min(this.curMinDown, angle);
        this.curAngles.push(angle);
      }
    }

    if (this.startTime !== null) {
      this.elapsed = (Date.now() - this.startTime) / 1000;
    }
    if (this.counter >= this.targetReps && !this.completed) {
      this.completed = true;
    }

    return this.snapshot(angle);
  }

  snapshot(angle: number): StsState {
    return {
      counter: this.counter,
      stage: this.stage,
      elapsed: Math.round(this.elapsed * 10) / 10,
      targetReps: this.targetReps,
      completed: this.completed,
      kneeAngle: Math.round(angle * 10) / 10,
      running: !this.completed,
      repsData: this.repsData,
    };
  }

  reset(): void {
    this.counter = 0;
    this.stage = "down";
    this.startTime = null;
    this.elapsed = 0;
    this.completed = false;
    this.repsData = [];
    this.curRepStart = null;
    this.curAngles = [];
    this.curMaxUp = 0;
    this.curMinDown = Infinity;
  }
}

// ─────────────────────────────────────────────
// useChairTest hook
// ─────────────────────────────────────────────

type ModelStatus = "idle" | "loading" | "ready" | "error";

const defaultState: StsState = {
  counter: 0, stage: "down", elapsed: 0, targetReps: 5,
  completed: false, kneeAngle: 0, running: false, repsData: [],
};

function useChairTest() {
  const [stsState, setStsState] = useState<StsState>(defaultState);
  const [modelStatus, setModelStatus] = useState<ModelStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [targetReps, setTargetReps] = useState(5);
  const [cameraActive, setCameraActive] = useState(false);
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");

  const fetchDevices = useCallback(async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter(d => d.kind === "videoinput");
      setVideoDevices(videoInputs);
      setSelectedDeviceId(prev => {
        if (!prev && videoInputs.length > 0) return videoInputs[0].deviceId;
        return prev;
      });
    } catch (e) {
      console.warn("無法列舉裝置：", e);
    }
  }, []);

  useEffect(() => {
    fetchDevices();
    navigator.mediaDevices?.addEventListener("devicechange", fetchDevices);
    return () => {
      navigator.mediaDevices?.removeEventListener("devicechange", fetchDevices);
    };
  }, [fetchDevices]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const sessionRef = useRef<StsSession>(new StsSession(5));
  const rafRef = useRef<number | null>(null);
  const runningRef = useRef(false);

  // ── 載入 MediaPipe 模型 ──
  const loadModel = useCallback(async () => {
    if (modelStatus === "loading" || modelStatus === "ready") return;
    setModelStatus("loading");
    setErrorMsg("");
    console.log("[AIVision] 開始載入 MediaPipe 模型...");
    try {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );
      console.log("[AIVision] FilesetResolver 成功，開始建立 PoseLandmarker...");
      const landmarker = await PoseLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numPoses: 1,
        minPoseDetectionConfidence: 0.6,
        minPosePresenceConfidence: 0.6,
        minTrackingConfidence: 0.6,
      });
      landmarkerRef.current = landmarker;
      setModelStatus("ready");
      console.log("[AIVision] 模型載入完成，已就緒");
    } catch (e) {
      const err = e as Error;
      console.error("[AIVision] 模型載入失敗：", err);
      console.error("[AIVision] 錯誤名稱：", err.name);
      console.error("[AIVision] 錯誤訊息：", err.message);
      setModelStatus("error");
      setErrorMsg(`模型載入失敗：${err.message}`);
    }
  }, [modelStatus]);

  useEffect(() => { loadModel(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── 攝影機（回傳 true = 成功，false = 失敗）──
  // deviceIdToUse 參數直接傳入，避免 closure 捕捉舊 state
  const startCamera = useCallback(async (deviceIdToUse?: string): Promise<boolean> => {
    const targetDeviceId = deviceIdToUse || selectedDeviceId;
    console.log(`[AIVision][Camera] 準備啟動攝影機（deviceId: ${targetDeviceId}）...`);
    console.log("[AIVision][Camera] 協定：", window.location.protocol, "| 主機：", window.location.hostname);

    // 確認 API 是否可用
    if (!navigator.mediaDevices?.getUserMedia) {
      const msg = "瀏覽器不支援 mediaDevices API（需要 HTTPS 或較新版瀏覽器）";
      console.error("[AIVision][Camera] ❌", msg);
      setErrorMsg(msg);
      return false;
    }

    // 僅記錄 Permissions API 狀態，不因 denied 提前中斷——讓 getUserMedia 本身決定結果
    try {
      const permStatus = await navigator.permissions.query({ name: "camera" as PermissionName });
      console.log("[AIVision][Camera] 🔑 Permissions API 狀態：", permStatus.state);
      if (permStatus.state === "denied") {
        console.warn("[AIVision][Camera] ⚠️ Permissions API 回傳 denied，但仍繼續嘗試 getUserMedia（狀態可能過時）");
      }
    } catch (permErr) {
      console.warn("[AIVision][Camera] Permissions API 不支援或查詢失敗：", permErr);
    }

    // 核心：直接發出 getUserMedia 請求
    try {
      console.log("[AIVision][Camera] 發出 getUserMedia 請求...");
      
      const videoConstraints: MediaTrackConstraints = {
        width: { ideal: 640 }, height: { ideal: 480 }
      };
      
      if (targetDeviceId) {
        videoConstraints.deviceId = { exact: targetDeviceId };
      } else {
        videoConstraints.facingMode = "environment";
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraints,
        audio: false,
      });
      
      fetchDevices();
      const tracks = stream.getVideoTracks();
      console.log("[AIVision][Camera] ✅ 取得串流成功，視訊軌：", tracks.length);
      tracks.forEach((t, i) => {
        const s = t.getSettings();
        console.log(`[AIVision][Camera]   軌 ${i + 1}：`, t.label, `${s.width}x${s.height}`, "狀態：", t.readyState);
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        console.log("[AIVision][Camera] video.play() 完成，readyState：", videoRef.current.readyState);
      }
      setCameraActive(true);
      setErrorMsg("");
      return true;
    } catch (err) {
      const e = err as DOMException;
      console.error("[AIVision][Camera] ❌ getUserMedia 失敗 —— name:", e.name, "| message:", e.message);

      let hint = "";
      if (e.name === "NotAllowedError" || e.name === "PermissionDeniedError") {
        hint = "請點擊網址列左邊的 🔒 圖示 → 攝影機 → 允許，再重新整理頁面";
        console.error("[AIVision][Camera] → 權限被拒。請在瀏覽器設定中允許攝影機存取後重新整理");
      } else if (e.name === "NotFoundError") {
        hint = "找不到攝影機裝置，請確認攝影機已連接";
        console.error("[AIVision][Camera] → 找不到攝影機裝置");
      } else if (e.name === "NotReadableError") {
        hint = "攝影機被其他程式佔用，請關閉 Teams / Zoom 等後再試";
        console.error("[AIVision][Camera] → 攝影機被佔用");
      } else if (e.name === "OverconstrainedError") {
        hint = "攝影機不支援所請求的規格";
        console.error("[AIVision][Camera] → Constraint 超出裝置能力");
      } else if (e.name === "SecurityError") {
        hint = "安全性限制，請確認使用 HTTPS 或 localhost";
        console.error("[AIVision][Camera] → SecurityError");
      }

      setErrorMsg(`無法開啟攝影機（${e.name}）：${e.message}${hint ? `\n${hint}` : ""}`);
      return false;
    }
  }, [selectedDeviceId, fetchDevices]);

  // ── 切換鏡頭（停止舊串流 → 設定新 deviceId → 重新開啟）──
  const changeCamera = useCallback(async (newDeviceId: string) => {
    console.log(`[AIVision][Camera] 切換鏡頭：${selectedDeviceId} → ${newDeviceId}`);
    setSelectedDeviceId(newDeviceId);

    if (cameraActive) {
      setCameraActive(false);
      streamRef.current?.getTracks().forEach(t => t.stop());
      streamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;

      await startCamera(newDeviceId);
    }
  }, [selectedDeviceId, cameraActive, startCamera]);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraActive(false);
  }, []);

  // ── 偵測迴圈 ──
  const stopDetectLoop = useCallback(() => {
    runningRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startDetectLoop = useCallback(() => {
    runningRef.current = true;
    let lastTs = -1;

    const loop = () => {
      if (!runningRef.current) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const landmarker = landmarkerRef.current;
      if (!video || !canvas || !landmarker || video.readyState < 2) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      const now = performance.now();
      if (now === lastTs) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      lastTs = now;

      // ── 偵測 ──
      const result = landmarker.detectForVideo(video, now);

      // ── 繪製到 canvas ──
      const ctx = canvas.getContext("2d")!;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);

      if (result.landmarks?.length) {
        const lm = result.landmarks[0];
        const side = pickSide(lm);
        const connections = side === "left" ? SIDE_CONNECTIONS_LEFT : SIDE_CONNECTIONS_RIGHT;

        // 繪製骨骼連線
        ctx.strokeStyle = "rgba(80,220,80,0.9)";
        ctx.lineWidth = 3;
        for (const [si, ei] of connections) {
          ctx.beginPath();
          ctx.moveTo(lm[si].x * canvas.width, lm[si].y * canvas.height);
          ctx.lineTo(lm[ei].x * canvas.width, lm[ei].y * canvas.height);
          ctx.stroke();
        }
        // 繪製關節點
        ctx.fillStyle = "rgba(255,180,0,1)";
        for (const [si] of connections) {
          ctx.beginPath();
          ctx.arc(lm[si].x * canvas.width, lm[si].y * canvas.height, 7, 0, Math.PI * 2);
          ctx.fill();
        }

        // ── 計次邏輯 ──
        const angle = calcPoseAngle(lm);
        const hipY = side === "left" ? lm[23].y : lm[24].y;
        const state = sessionRef.current.process(angle, hipY);
        setStsState({ ...state });

        if (state.completed) {
          stopDetectLoop();
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
  }, [stopDetectLoop]);

  // ── 測試控制 ──
  const startTest = useCallback(async () => {
    if (modelStatus !== "ready") {
      setErrorMsg("模型尚未就緒，請稍候");
      return;
    }
    sessionRef.current = new StsSession(targetReps);
    setStsState({ ...defaultState, targetReps });
    setErrorMsg("");

    if (!cameraActive) {
      const ok = await startCamera(selectedDeviceId);
      console.log("[AIVision][startTest] startCamera 結果：", ok);
      if (!ok) {
        console.error("[AIVision][startTest] 攝影機啟動失敗，中止測試");
        return;
      }
    }
    startDetectLoop();
  }, [modelStatus, targetReps, cameraActive, selectedDeviceId, startCamera, startDetectLoop]);

  const stopTest = useCallback(() => {
    stopDetectLoop();
    sessionRef.current.completed = true;
    // 直接更新 completed/running 欄位，保留目前 kneeAngle 不變成 0
    setStsState(prev => ({ ...prev, completed: true, running: false }));
  }, [stopDetectLoop]);

  const resetTest = useCallback(() => {
    stopDetectLoop();
    sessionRef.current.reset();
    setStsState({ ...defaultState, targetReps });
    setErrorMsg("");
  }, [stopDetectLoop, targetReps]);

  // ── 清理 ──
  useEffect(() => {
    return () => {
      stopDetectLoop();
      stopCamera();
      landmarkerRef.current?.close();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    stsState, modelStatus, errorMsg,
    targetReps, setTargetReps,
    cameraActive, videoDevices, selectedDeviceId, videoRef, canvasRef,
    startTest, stopTest, resetTest, stopCamera, changeCamera,
    reloadModel: loadModel,
  };
}

// ─────────────────────────────────────────────
// 主元件
// ─────────────────────────────────────────────

export default function AIVision() {
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [gaitTesting, setGaitTesting] = useState(false);
  const [gaitTime, setGaitTime] = useState(0);

  const {
    stsState, modelStatus, errorMsg,
    targetReps, setTargetReps,
    cameraActive, videoDevices, selectedDeviceId, videoRef, canvasRef,
    startTest, stopTest, resetTest, stopCamera, changeCamera,
    reloadModel,
  } = useChairTest();

  const stageLabel = stsState.stage === "up" ? "站立" : "坐下";
  const stageColor = stsState.stage === "up" ? "text-green-400" : "text-blue-400";
  const modelReady = modelStatus === "ready";

  const assessResult = () => {
    if (!stsState.completed) return null;
    return stsState.elapsed < 15
      ? <span className="text-green-600">正常</span>
      : <span className="text-red-600">偏慢</span>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">AI視覺功能</h1>
        <p className="text-gray-600">透過攝影機與AI技術進行動態功能評估</p>
      </div>

      <Tabs defaultValue="calibration" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="calibration" className="flex items-center gap-2">
            <Ruler className="h-4 w-4" />環境校準
          </TabsTrigger>
          <TabsTrigger value="gait" className="flex items-center gap-2">
            <Footprints className="h-4 w-4" />步態測試
          </TabsTrigger>
          <TabsTrigger value="chair" className="flex items-center gap-2">
            <Armchair className="h-4 w-4" />起立測試
          </TabsTrigger>
        </TabsList>

        {/* ── 環境校準 ── */}
        <TabsContent value="calibration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>環境校準與測量引導</CardTitle>
              <CardDescription>校準攝影機與測量環境，確保測試準確度</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                <Camera className="h-16 w-16 text-gray-600" />
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 px-3 py-2 rounded-lg text-white text-sm">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  攝影機預覽
                </div>
                {isCalibrating && (
                  <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                    <div className="bg-white p-4 rounded-lg shadow-lg flex items-center gap-3">
                      <div className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full" />
                      <span>校準中...</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span>1. 攝影機位置</span>
                  </div>
                  <p className="text-sm text-gray-600">請將攝影機置於距離測試者2-3公尺處，高度約1公尺</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span>2. 光源設定</span>
                  </div>
                  <p className="text-sm text-gray-600">確保環境光線充足，避免背光或強光直射</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-5 w-5 text-yellow-500" />
                    <span>3. 空間準備</span>
                  </div>
                  <p className="text-sm text-gray-600">清空至少6公尺的直線行走空間</p>
                </div>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-3">
                <div className="flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-blue-600" />
                  <span>校準參考物件</span>
                </div>
                <p className="text-sm text-gray-600">
                  請將已知長度的參考物件（如標準A4紙：21cm × 29.7cm）置於畫面中央，用於距離校準
                </p>
                <div className="flex gap-2">
                  <input type="number" placeholder="參考物件長度 (cm)"
                    className="flex h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm flex-1"
                    defaultValue="29.7" />
                  <Button onClick={() => setIsCalibrating(true)} disabled={isCalibrating}>
                    {isCalibrating ? "校準中..." : "開始校準"}
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 border rounded-lg">
                  <p className="text-sm text-gray-600">校準狀態</p>
                  <p className="text-xl mt-1">{isCalibrating ? "進行中" : "未校準"}</p>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="text-sm text-gray-600">測量精度</p>
                  <p className="text-xl mt-1">± 2cm</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── 步態測試 ── */}
        <TabsContent value="gait" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>6米步態速度測試</CardTitle>
              <CardDescription>測量正常步行速度，評估行動能力</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                <Footprints className="h-16 w-16 text-gray-600" />
                {gaitTesting && (
                  <>
                    <div className="absolute top-4 left-4 bg-red-500 px-3 py-2 rounded-lg text-white text-sm flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-white animate-pulse" />測試中
                    </div>
                    <div className="absolute top-4 right-4 bg-black/70 px-4 py-2 rounded-lg text-white text-2xl">
                      {gaitTime.toFixed(1)}s
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-blue-500 animate-pulse" />
                  </>
                )}
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="mb-2">測試說明：</p>
                      <ul className="space-y-1 list-disc list-inside text-gray-700">
                        <li>請受測者以平常速度直線步行6公尺</li>
                        <li>系統會自動偵測起點與終點，計算步行時間</li>
                        <li>建議進行2-3次測試，取最佳成績</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1"
                    onClick={() => {
                      setGaitTesting(true);
                      const iv = setInterval(() => setGaitTime(t => t + 0.1), 100);
                      setTimeout(() => { clearInterval(iv); setGaitTesting(false); }, 7000);
                    }}
                    disabled={gaitTesting}>
                    <Play className="h-4 w-4 mr-2" />開始測試
                  </Button>
                  <Button variant="outline"
                    onClick={() => { setGaitTesting(false); setGaitTime(0); }}
                    disabled={!gaitTesting}>
                    <StopCircle className="h-4 w-4 mr-2" />停止
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">測試時間</p>
                    <p className="text-2xl">{gaitTime.toFixed(1)}s</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">步行速度</p>
                    <p className="text-2xl">{gaitTime > 0 ? (6 / gaitTime).toFixed(2) : "0.00"} m/s</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">評估結果</p>
                    <p className="text-xl">
                      {gaitTime === 0 ? "-" : (6 / gaitTime) > 0.8
                        ? <span className="text-green-600">正常</span>
                        : <span className="text-red-600">偏低</span>}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── 起立蹲下測試（純前端 MediaPipe JS） ── */}
        <TabsContent value="chair" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>5次起立蹲下測試</CardTitle>
              <CardDescription>評估下肢肌力與功能性活動能力（瀏覽器端 AI 骨骼偵測）</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">

              {/* AI 模型狀態列 */}
              <div className={`flex items-center justify-between px-4 py-2 rounded-lg border text-sm ${modelReady ? "bg-green-50 border-green-200 text-green-700"
                : modelStatus === "loading" ? "bg-yellow-50 border-yellow-200 text-yellow-700"
                  : "bg-red-50 border-red-200 text-red-700"
                }`}>
                <div className="flex items-center gap-2">
                  {modelStatus === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
                  {modelReady && <CheckCircle2 className="h-4 w-4" />}
                  {modelStatus === "error" && <AlertCircle className="h-4 w-4" />}
                  {modelStatus === "loading" ? "AI 模型載入中（首次需下載約 3MB）..."
                    : modelReady ? "AI 模型就緒（瀏覽器端運行）"
                      : modelStatus === "error" ? "模型載入失敗"
                        : "尚未載入模型"}
                </div>
                <div className="flex items-center gap-2">
                  {cameraActive
                    ? <span className="flex items-center gap-1">
                      <Video className="h-4 w-4" />
                      攝影機開啟中
                    </span>
                    : <span className="flex items-center gap-1 text-gray-500"><VideoOff className="h-4 w-4" />攝影機未啟動</span>}
                  
                  {/* 電腦版鏡頭下拉選單 */}
                  {videoDevices.length > 0 && (
                    <select
                      value={selectedDeviceId}
                      onChange={(e) => changeCamera(e.target.value)}
                      disabled={stsState.running}
                      className="ml-2 h-7 max-w-[200px] truncate rounded border border-gray-200 bg-white px-2 text-xs text-gray-700 outline-none focus:border-blue-500 disabled:opacity-50"
                    >
                      {videoDevices.map((device, i) => (
                        <option key={device.deviceId || `cam-${i}`} value={device.deviceId}>
                          {device.label || `攝影機 ${i + 1}`}
                        </option>
                      ))}
                    </select>
                  )}
                  {modelStatus === "error" && (
                    <Button variant="ghost" size="sm" onClick={reloadModel} className="h-7 px-3 text-xs">
                      重試
                    </Button>
                  )}
                </div>
              </div>

              {/* 錯誤提示 */}
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <p className="whitespace-pre-line">{errorMsg}</p>
                </div>
              )}

              {/* 攝影機 / 骨骼偵測畫面 */}
              <div className="aspect-video bg-gray-900 rounded-lg relative overflow-hidden">
                {/* 隱藏的原始 video 供 MediaPipe 讀取 */}
                <video ref={videoRef} autoPlay playsInline muted className="hidden" />

                {/* canvas：同時顯示攝影機畫面 + 骨骼覆蓋 */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ display: cameraActive ? "block" : "none" }}
                />

                {/* 未啟動時佔位 */}
                {!cameraActive && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    {stsState.completed ? (
                      <div className="text-center">
                        <CheckCircle2 className="h-16 w-16 text-green-400 mx-auto mb-3" />
                        <p className="text-white text-2xl font-bold mb-1">測試完成！</p>
                        <p className="text-gray-300">{stsState.targetReps} 次・耗時 {stsState.elapsed.toFixed(1)} 秒</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        {modelStatus === "loading"
                          ? <Loader2 className="h-16 w-16 text-blue-400 mx-auto mb-3 animate-spin" />
                          : <Armchair className="h-16 w-16 text-gray-600 mx-auto mb-3" />}
                        <p className="text-gray-500 text-sm">
                          {modelReady ? "點擊「開始測試」啟動攝影機與 AI 偵測" : "請等待 AI 模型載入完成"}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 測試中 HUD */}
                {stsState.running && (
                  <>
                    <div className="absolute top-4 left-4 bg-red-500/90 px-3 py-1.5 rounded-lg text-white text-sm flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-white animate-pulse" />AI 偵測中
                    </div>
                    <div className="absolute top-4 right-4 bg-black/70 px-4 py-2 rounded-lg text-white text-2xl tabular-nums">
                      {stsState.elapsed.toFixed(1)}s
                    </div>
                    <div className="absolute top-1/2 left-4 -translate-y-1/2">
                      <div className={`text-4xl font-bold drop-shadow-lg ${stageColor}`}>{stageLabel}</div>
                      <div className="text-white/80 text-xs mt-1">膝角 {stsState.kneeAngle.toFixed(1)}°</div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <div className="flex items-center justify-between text-white mb-1.5">
                        <span className="text-sm">完成進度</span>
                        <span className="text-xl font-bold tabular-nums">{stsState.counter} / {stsState.targetReps}</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2.5">
                        <div className="bg-blue-400 h-2.5 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min((stsState.counter / stsState.targetReps) * 100, 100)}%` }} />
                      </div>
                    </div>
                  </>
                )}

                
              </div>

              {/* 說明 */}
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="mb-2">測試說明：</p>
                    <ul className="space-y-1 list-disc list-inside text-gray-700">
                      <li>請受測者從椅子上完全站起後再坐下，重複指定次數</li>
                      <li>雙手交叉於胸前，不可使用扶手</li>
                      <li>AI 自動偵測膝蓋角度（站立 &gt; 160°，坐下 &lt; 100°）</li>
                      <li>正常參考值：5次 &lt; 15秒</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 目標次數 */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm text-gray-600 whitespace-nowrap">目標次數：</span>
                {[3, 5, 10].map(n => (
                  <Button key={n} variant={targetReps === n ? "default" : "outline"} size="sm"
                    onClick={() => setTargetReps(n)} disabled={stsState.running}>{n} 次</Button>
                ))}
                <input type="number" min={1} max={30} value={targetReps}
                  onChange={e => setTargetReps(Math.max(1, parseInt(e.target.value) || 1))}
                  disabled={stsState.running}
                  className="h-9 w-20 rounded-md border border-gray-300 bg-white px-3 text-sm" />
              </div>

              {/* 控制按鈕 */}
              <div className="flex gap-3">
                <Button className="flex-1" onClick={startTest} disabled={stsState.running || !modelReady}>
                  <Play className="h-4 w-4 mr-2" />
                  {stsState.completed ? "再測一次" : "開始測試"}
                </Button>
                <Button variant="outline" onClick={stopTest} disabled={!stsState.running}>
                  <StopCircle className="h-4 w-4 mr-2" />停止
                </Button>
                <Button variant="ghost" onClick={() => { resetTest(); stopCamera(); }} disabled={stsState.running}>
                  <RotateCcw className="h-4 w-4 mr-2" />重置
                </Button>
              </div>

              {/* 即時數據 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">完成次數</p>
                  <p className="text-2xl font-bold tabular-nums">{stsState.counter} / {stsState.targetReps}</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">測試時間</p>
                  <p className="text-2xl tabular-nums">{stsState.elapsed.toFixed(1)}s</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">膝蓋角度</p>
                  <p className="text-2xl tabular-nums">{stsState.kneeAngle.toFixed(1)}°</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">評估結果</p>
                  <p className="text-xl">
                    {assessResult() ?? (stsState.running ? <span className="text-blue-600">測試中</span> : "-")}
                  </p>
                </div>
              </div>

              {/* 動作階段指示器 */}
              {(stsState.running || stsState.completed) && (
                <div className="flex gap-3">
                  <div className={`flex-1 p-3 rounded-lg border-2 text-center transition-all ${stsState.stage === "up" ? "border-green-400 bg-green-50" : "border-gray-200 bg-gray-50"}`}>
                    <p className="text-sm font-medium text-gray-700">站立</p>
                    <p className="text-xs text-gray-500 mt-1">膝角 &gt; 160°</p>
                  </div>
                  <div className={`flex-1 p-3 rounded-lg border-2 text-center transition-all ${stsState.stage === "down" ? "border-blue-400 bg-blue-50" : "border-gray-200 bg-gray-50"}`}>
                    <p className="text-sm font-medium text-gray-700">坐下</p>
                    <p className="text-xs text-gray-500 mt-1">膝角 &lt; 100°</p>
                  </div>
                </div>
              )}

            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
