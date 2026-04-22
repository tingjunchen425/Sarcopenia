import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Activity, TrendingUp, AlertCircle, Users, FileText, Camera, Lightbulb, Sun } from "lucide-react";
import React from "react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">肌少症評估系統</h1>
        <p className="text-gray-600">歡迎使用智慧肌少症檢測與評估平台</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-4 w-4" />
              總檢測人數
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl">156</p>
            <p className="text-sm text-gray-600 mt-1">本月新增 23 人</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4" />
              高風險人數
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl text-red-600">12</p>
            <p className="text-sm text-gray-600 mt-1">佔總人數 7.7%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              本月檢測次數
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl">284</p>
            <p className="text-sm text-green-600 mt-1">較上月增加 15%</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>快速開始</CardTitle>
            <CardDescription>選擇適合的檢測方式</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start h-auto py-4 px-4" variant="outline">
              <div className="flex items-start gap-3 text-left">
                <FileText className="h-6 w-6 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="mb-1">快速檢測</p>
                  <p className="text-sm text-gray-600">使用SARC-F問卷與基本生理指標進行初步篩檢</p>
                </div>
              </div>
            </Button>
            <Button className="w-full justify-start h-auto py-4 px-4" variant="outline">
              <div className="flex items-start gap-3 text-left">
                <Camera className="h-6 w-6 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="mb-1">AI視覺評估</p>
                  <p className="text-sm text-gray-600">透過攝影機進行步態與功能性動作分析</p>
                </div>
              </div>
            </Button>
            <Button className="w-full justify-start h-auto py-4 px-4" variant="outline">
              <div className="flex items-start gap-3 text-left">
                <Activity className="h-6 w-6 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="mb-1">完整評估</p>
                  <p className="text-sm text-gray-600">結合所有檢測項目進行全面性評估</p>
                </div>
              </div>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>肌少症衛教知識</CardTitle>
            <CardDescription>Health Education</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Lightbulb className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">
                      <strong>你知道嗎？</strong>65 歲以上長者每日應攝取 1.2g/kg 的蛋白質。
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Activity className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">
                      <strong>今日運動推薦：</strong>5 分鐘居家深蹲教學。
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sun className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">
                      <strong>維生素D小提醒：</strong>每天曬太陽 15-20 分鐘有助於維持肌肉健康。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>系統功能介紹</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="mb-2 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                基本設定
              </h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• 帳號與權限管理</li>
                <li>• 生理檔案建立</li>
                <li>• 檢測紀錄追蹤</li>
              </ul>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-600" />
                快速檢測
              </h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• SARC-F問卷評估</li>
                <li>• 生理指標輸入</li>
                <li>• 初步風險篩檢</li>
              </ul>
            </div>

            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h3 className="mb-2 flex items-center gap-2">
                <Camera className="h-5 w-5 text-purple-600" />
                AI視覺功能
              </h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• 環境校準與測量引導</li>
                <li>• 6米步態速度測試</li>
                <li>• 5次起立蹲下測試</li>
              </ul>
            </div>

            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <h3 className="mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-orange-600" />
                診斷分析
              </h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• 肌肉質量估算</li>
                <li>• 風險等級評估</li>
                <li>• 可視化圖表與PDF導出</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="mb-1">使用提醒</p>
            <p className="text-gray-700">
              本系統提供的評估結果僅供參考，不能取代專業醫療診斷。如有疑慮，請諮詢專業醫療人員。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
