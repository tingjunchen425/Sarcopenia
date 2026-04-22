import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { User, FileText, History, Save } from "lucide-react";
import React from "react";

export default function BasicSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">基本設定</h1>
        <p className="text-gray-600">管理您的帳號資訊與個人健康檔案</p>
      </div>

      <Tabs defaultValue="account" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="account" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            帳號與權限
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            生理檔案
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="h-4 w-4" />
            檢測紀錄
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>帳號與權限管理</CardTitle>
              <CardDescription>管理您的帳號資訊與使用權限</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">使用者名稱</Label>
                <Input id="username" placeholder="輸入使用者名稱" defaultValue="張小明" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">電子郵件</Label>
                <Input id="email" type="email" placeholder="輸入電子郵件" defaultValue="ming.chang@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">使用者角色</Label>
                <select id="role" className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm">
                  <option>醫療人員</option>
                  <option>管理員</option>
                  <option>患者</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">變更密碼</Label>
                <Input id="password" type="password" placeholder="輸入新密碼" />
              </div>
              <Button className="w-full md:w-auto">
                <Save className="h-4 w-4 mr-2" />
                儲存變更
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>生理檔案</CardTitle>
              <CardDescription>記錄與管理個人基本生理資訊</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">年齡</Label>
                  <Input id="age" type="number" placeholder="輸入年齡" defaultValue="68" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">性別</Label>
                  <select id="gender" className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm">
                    <option>男性</option>
                    <option>女性</option>
                    <option>其他</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">身高 (cm)</Label>
                  <Input id="height" type="number" placeholder="輸入身高" defaultValue="168" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">體重 (kg)</Label>
                  <Input id="weight" type="number" placeholder="輸入體重" defaultValue="62" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bmi">BMI</Label>
                  <Input id="bmi" type="text" disabled defaultValue="21.97" className="bg-gray-100" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="muscle">肌肉量 (kg)</Label>
                  <Input id="muscle" type="number" placeholder="輸入肌肉量" defaultValue="42.5" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="medical">病史與用藥記錄</Label>
                <textarea 
                  id="medical" 
                  className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                  placeholder="輸入病史與用藥記錄"
                  defaultValue="高血壓，服用降壓藥"
                />
              </div>
              <Button className="w-full md:w-auto">
                <Save className="h-4 w-4 mr-2" />
                儲存生理檔案
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>檢測紀錄追蹤</CardTitle>
              <CardDescription>查看歷史檢測記錄與趨勢分析</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: "2026-02-05", type: "完整檢測", score: 85, risk: "低風險" },
                  { date: "2026-01-20", type: "快速檢測", score: 78, risk: "中風險" },
                  { date: "2026-01-05", type: "AI視覺檢測", score: 72, risk: "中風險" },
                  { date: "2025-12-15", type: "完整檢測", score: 68, risk: "中風險" },
                ].map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-500">{record.date}</span>
                        <span className="text-sm px-2 py-1 bg-blue-100 text-blue-800 rounded">
                          {record.type}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-4">
                        <span className="text-sm">評分: <span className="font-semibold">{record.score}</span></span>
                        <span className={`text-sm px-2 py-1 rounded ${
                          record.risk === "低風險" ? "bg-green-100 text-green-800" :
                          record.risk === "中風險" ? "bg-yellow-100 text-yellow-800" :
                          "bg-red-100 text-red-800"
                        }`}>
                          {record.risk}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">查看詳情</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
