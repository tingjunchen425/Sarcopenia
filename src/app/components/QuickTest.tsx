import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ClipboardList, Activity, Save, CheckCircle } from "lucide-react";
import { useState } from "react"; 
import React from "react";

export default function QuickTest() {
  const [sarcfScores, setSarcfScores] = useState({
    strength: 0,
    walk: 0,
    chair: 0,
    stairs: 0,
    falls: 0
  });

  const totalScore = Object.values(sarcfScores).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">快速檢測</h1>
        <p className="text-gray-600">透過SARC-F問卷與生理指標進行初步篩檢</p>
      </div>

      <Tabs defaultValue="sarcf" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="sarcf" className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4" />
            SARC-F問卷
          </TabsTrigger>
          <TabsTrigger value="physical" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            生理指標輸入
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sarcf" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>SARC-F肌少症篩檢問卷</CardTitle>
              <CardDescription>
                請回答以下5個問題，每題0-2分，總分≥4分表示可能有肌少症風險
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 border rounded-lg space-y-3">
                  <Label className="text-base">1. 力量 (Strength) - 您提起或搬運10公斤重的物品有多困難？</Label>
                  <div className="space-y-2 ml-4">
                    {[
                      { value: 0, label: "不困難" },
                      { value: 1, label: "有些困難" },
                      { value: 2, label: "非常困難或無法完成" }
                    ].map((option) => (
                      <div key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          id={`strength-${option.value}`}
                          name="strength"
                          value={option.value}
                          onChange={(e) => setSarcfScores({...sarcfScores, strength: parseInt(e.target.value)})}
                          className="mr-2"
                        />
                        <label htmlFor={`strength-${option.value}`}>{option.label}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <Label className="text-base">2. 行走 (Assistance walking) - 您走過一個房間有多困難？</Label>
                  <div className="space-y-2 ml-4">
                    {[
                      { value: 0, label: "不困難" },
                      { value: 1, label: "有些困難" },
                      { value: 2, label: "非常困難、需要輔助或無法完成" }
                    ].map((option) => (
                      <div key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          id={`walk-${option.value}`}
                          name="walk"
                          value={option.value}
                          onChange={(e) => setSarcfScores({...sarcfScores, walk: parseInt(e.target.value)})}
                          className="mr-2"
                        />
                        <label htmlFor={`walk-${option.value}`}>{option.label}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <Label className="text-base">3. 起身 (Rise from a chair) - 從椅子或床上起身有多困難？</Label>
                  <div className="space-y-2 ml-4">
                    {[
                      { value: 0, label: "不困難" },
                      { value: 1, label: "有些困難" },
                      { value: 2, label: "非常困難或無法自行完成" }
                    ].map((option) => (
                      <div key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          id={`chair-${option.value}`}
                          name="chair"
                          value={option.value}
                          onChange={(e) => setSarcfScores({...sarcfScores, chair: parseInt(e.target.value)})}
                          className="mr-2"
                        />
                        <label htmlFor={`chair-${option.value}`}>{option.label}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <Label className="text-base">4. 爬樓梯 (Climb stairs) - 爬10階樓梯有多困難？</Label>
                  <div className="space-y-2 ml-4">
                    {[
                      { value: 0, label: "不困難" },
                      { value: 1, label: "有些困難" },
                      { value: 2, label: "非常困難或無法完成" }
                    ].map((option) => (
                      <div key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          id={`stairs-${option.value}`}
                          name="stairs"
                          value={option.value}
                          onChange={(e) => setSarcfScores({...sarcfScores, stairs: parseInt(e.target.value)})}
                          className="mr-2"
                        />
                        <label htmlFor={`stairs-${option.value}`}>{option.label}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <Label className="text-base">5. 跌倒 (Falls) - 過去一年內您跌倒過幾次？</Label>
                  <div className="space-y-2 ml-4">
                    {[
                      { value: 0, label: "沒有跌倒" },
                      { value: 1, label: "1-3次" },
                      { value: 2, label: "4次或以上" }
                    ].map((option) => (
                      <div key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          id={`falls-${option.value}`}
                          name="falls"
                          value={option.value}
                          onChange={(e) => setSarcfScores({...sarcfScores, falls: parseInt(e.target.value)})}
                          className="mr-2"
                        />
                        <label htmlFor={`falls-${option.value}`}>{option.label}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">總分</p>
                    <p className="text-3xl">{totalScore} / 10</p>
                  </div>
                  <div className={`px-4 py-2 rounded-lg ${
                    totalScore >= 4 ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
                  }`}>
                    {totalScore >= 4 ? "建議進行完整評估" : "目前風險較低"}
                  </div>
                </div>
              </div>

              <Button className="w-full md:w-auto">
                <Save className="h-4 w-4 mr-2" />
                儲存問卷結果
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="physical" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>生理指標輸入</CardTitle>
              <CardDescription>輸入握力、步速等關鍵生理指標</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="grip-left">左手握力 (kg)</Label>
                  <Input id="grip-left" type="number" step="0.1" placeholder="輸入左手握力" defaultValue="28.5" />
                  <p className="text-xs text-gray-500">正常範圍：男性 &gt; 28kg，女性 &gt; 18kg</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="grip-right">右手握力 (kg)</Label>
                  <Input id="grip-right" type="number" step="0.1" placeholder="輸入右手握力" defaultValue="30.2" />
                  <p className="text-xs text-gray-500">取較佳手的握力值</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gait-speed">步行速度 (m/s)</Label>
                  <Input id="gait-speed" type="number" step="0.01" placeholder="輸入步行速度" defaultValue="0.85" />
                  <p className="text-xs text-gray-500">正常範圍：&gt; 0.8 m/s</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="chair-stand">5次起立時間 (秒)</Label>
                  <Input id="chair-stand" type="number" step="0.1" placeholder="輸入完成時間" defaultValue="12.3" />
                  <p className="text-xs text-gray-500">正常範圍：&lt; 15秒</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="calf">小腿圍 (cm)</Label>
                  <Input id="calf" type="number" step="0.1" placeholder="輸入小腿圍" defaultValue="33.5" />
                  <p className="text-xs text-gray-500">正常範圍：男性 &gt; 34cm，女性 &gt; 33cm</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="arm">上臂圍 (cm)</Label>
                  <Input id="arm" type="number" step="0.1" placeholder="輸入上臂圍" defaultValue="28.2" />
                  <p className="text-xs text-gray-500">用於評估肌肉量</p>
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">已完成基本指標輸入</p>
                  <p className="text-xs text-gray-600 mt-1">建議配合AI視覺功能進行更準確的動態評估</p>
                </div>
              </div>

              <Button className="w-full md:w-auto">
                <Save className="h-4 w-4 mr-2" />
                儲存生理指標
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
