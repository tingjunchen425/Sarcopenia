import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Label } from "./ui/label";
import { Activity, TrendingUp, BarChart3, FileDown, AlertTriangle, CheckCircle } from "lucide-react";
import { LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import React from "react";

export default function DiagnosisReport() {
  const historyData = [
    { date: "12月", muscle: 42.1, grip: 28.5, gait: 0.78 },
    { date: "1月", muscle: 42.3, grip: 29.0, gait: 0.80 },
    { date: "2月", muscle: 42.5, grip: 30.2, gait: 0.85 }
  ];

  const radarData = [
    { subject: "握力", score: 75, fullMark: 100 },
    { subject: "步速", score: 85, fullMark: 100 },
    { subject: "肌肉量", score: 70, fullMark: 100 },
    { subject: "平衡能力", score: 80, fullMark: 100 },
    { subject: "下肢力量", score: 78, fullMark: 100 }
  ];

  const categoryData = [
    { name: "握力", value: 30.2, standard: 28, unit: "kg" },
    { name: "步速", value: 0.85, standard: 0.8, unit: "m/s" },
    { name: "起立", value: 12.3, standard: 15, unit: "秒" },
    { name: "小腿圍", value: 33.5, standard: 33, unit: "cm" }
  ];

  // AI視覺功能測試數據
  const gaitSpeedHistory = [
    { date: "12/05", speed: 0.78, distance: 6, time: 7.7 },
    { date: "12/20", speed: 0.80, distance: 6, time: 7.5 },
    { date: "01/10", speed: 0.82, distance: 6, time: 7.3 },
    { date: "01/25", speed: 0.83, distance: 6, time: 7.2 },
    { date: "02/10", speed: 0.85, distance: 6, time: 7.1 }
  ];

  const chairStandHistory = [
    { date: "12/05", time: 13.8, count: 5 },
    { date: "12/20", time: 13.5, count: 5 },
    { date: "01/10", time: 13.0, count: 5 },
    { date: "01/25", time: 12.8, count: 5 },
    { date: "02/10", time: 12.3, count: 5 }
  ];

  const aiVisionComparison = [
    { 
      name: "步態速度", 
      value: 0.76, 
      standard: 0.8, 
      unit: "m/s",
      status: "未達標"
    },
    { 
      name: "起立測試", 
      value: 14.2, 
      standard: 15, 
      unit: "秒",
      status: "正常"
    }
  ];

  // 步態曲線數據（模擬一個步態週期）
  const gaitCycleData = [
    { phase: 0, leftLeg: 0, rightLeg: 85 },
    { phase: 10, leftLeg: 20, rightLeg: 70 },
    { phase: 20, leftLeg: 45, rightLeg: 50 },
    { phase: 30, leftLeg: 70, rightLeg: 30 },
    { phase: 40, leftLeg: 85, rightLeg: 15 },
    { phase: 50, leftLeg: 90, rightLeg: 5 },
    { phase: 60, leftLeg: 70, rightLeg: 25 },
    { phase: 70, leftLeg: 45, rightLeg: 50 },
    { phase: 80, leftLeg: 20, rightLeg: 75 },
    { phase: 90, leftLeg: 5, rightLeg: 90 },
    { phase: 100, leftLeg: 0, rightLeg: 85 }
  ];

  // 基本步態參數
  const gaitParameters = [
    { name: "平均步長", value: 58.5, standard: 55, unit: "cm", status: "正常" },
    { name: "平均步時", value: 0.52, standard: 0.55, unit: "秒", status: "優良" },
    { name: "跨步頻率", value: 115, standard: 110, unit: "步/分", status: "正常" }
  ];

  // 步態穩定性數據
  const gaitVariabilityData = [
    { metric: "步長變異性", value: 3.2, threshold: 5.0, unit: "%" },
    { metric: "步時變異性", value: 2.8, threshold: 4.5, unit: "%" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">診斷分析與結果報告</h1>
        <p className="text-gray-600">綜合評估肌少症風險並生成詳細報告</p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">綜合評估</TabsTrigger>
          <TabsTrigger value="muscle">肌肉質量</TabsTrigger>
          <TabsTrigger value="charts">可視化圖表</TabsTrigger>
          <TabsTrigger value="export">導出報告</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">綜合評分</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl mb-2">78 <span className="text-lg text-gray-500">/ 100</span></div>
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  低風險
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">風險等級</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl mb-2 text-green-600">低風險</div>
                <p className="text-sm text-gray-600">各項指標大致正常</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">SARC-F分數</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl mb-2">2 <span className="text-lg text-gray-500">/ 10</span></div>
                <p className="text-sm text-gray-600">&lt; 4分為正常</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>各項指標評估</CardTitle>
              <CardDescription>詳細的生理指標分析結果</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "握力測試", value: "30.2 kg", status: "正常", color: "green", detail: "優於標準值 28kg" },
                  { name: "步行速度", value: "0.85 m/s", status: "正常", color: "green", detail: "優於標準值 0.8 m/s" },
                  { name: "起立測試", value: "12.3 秒", status: "正常", color: "green", detail: "優於標準值 15秒" },
                  { name: "小腿圍", value: "33.5 cm", status: "正常", color: "green", detail: "符合標準值 33cm" },
                  { name: "肌肉質量", value: "42.5 kg", status: "稍低", color: "yellow", detail: "建議加強肌力訓練" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span>{item.name}</span>
                        <span className={`px-2 py-1 rounded text-sm ${
                          item.color === "green" ? "bg-green-100 text-green-800" :
                          item.color === "yellow" ? "bg-yellow-100 text-yellow-800" :
                          "bg-red-100 text-red-800"
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{item.detail}</p>
                    </div>
                    <div className="text-xl">{item.value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>建議與改善方案</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Activity className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="mb-1">運動建議</p>
                      <p className="text-sm text-gray-700">建議每週進行2-3次阻力訓練，每次30-45分鐘，重點訓練下肢肌群</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="mb-1">營養建議</p>
                      <p className="text-sm text-gray-700">增加蛋白質攝取，每日至少1.2g/kg體重，多食用魚類、豆類、瘦肉</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="mb-1">追蹤建議</p>
                      <p className="text-sm text-gray-700">建議3個月後進行複檢，持續監測肌肉量與功能性指標變化</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="muscle" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>肌肉質量估算</CardTitle>
              <CardDescription>基於生物電阻抗分析(BIA)與人體測量學估算</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">總肌肉量</p>
                    <p className="text-3xl mb-2">42.5 kg</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">相對於理想值: 75%</p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">骨骼肌質量指數 (SMI)</p>
                    <p className="text-3xl mb-2">7.12 kg/m²</p>
                    <p className="text-sm text-green-600">正常範圍 (男性: &gt; 7.0 kg/m²)</p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">體脂率</p>
                    <p className="text-3xl mb-2">22.3%</p>
                    <p className="text-sm text-gray-600">正常範圍 (18-25%)</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="mb-2">肌肉分布分析</p>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>上肢肌肉量</span>
                          <span>6.8 kg</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: "80%" }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>下肢肌肉量</span>
                          <span>18.2 kg</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "70%" }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>軀幹肌肉量</span>
                          <span>17.5 kg</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: "78%" }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="mb-1">改善重點</p>
                        <p className="text-gray-700">下肢肌肉量相對較低，建議加強深蹲、弓箭步等下肢訓練動作</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm mb-3">肌肉量趨勢變化</p>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={historyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="muscle" stroke="#3b82f6" strokeWidth={2} name="肌肉量 (kg)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="charts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                可視化圖表
              </CardTitle>
              <CardDescription>各項指標的圖表化呈現</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <h3 className="mb-3">各項指標對比</h3>
                <div className="grid grid-cols-2 gap-4">
                  {categoryData.map((item, index) => {
                    const percentage = (item.value / item.standard) * 100;
                    const isGood = percentage >= 100;
                    
                    return (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-medium">{item.name}</span>
                          <span className={`px-2 py-1 rounded text-xs ${
                            isGood ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {isGood ? "達標" : "未達標"}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-xs text-gray-500 mb-1">實測值</div>
                            <div className="flex items-baseline gap-1">
                              <span className="text-2xl font-semibold text-blue-600">{item.value}</span>
                              <span className="text-sm text-gray-500">{item.unit}</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 mb-1">標準值</div>
                            <div className="flex items-baseline gap-1">
                              <span className="text-2xl">{item.standard}</span>
                              <span className="text-sm text-gray-500">{item.unit}</span>
                            </div>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${isGood ? "bg-green-500" : "bg-yellow-500"}`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="mb-3">綜合能力雷達圖</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="評估分數" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h3 className="mb-3">歷史趨勢分析</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={historyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="grip" stroke="#10b981" strokeWidth={2} name="握力 (kg)" />
                    <Line yAxisId="right" type="monotone" dataKey="gait" stroke="#f59e0b" strokeWidth={2} name="步速 (m/s)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="pt-6 border-t">
                <h3 className="mb-4 text-lg flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-600" />
                  AI視覺功能測試分析
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="mb-3">步態速度測試趨勢</h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={gaitSpeedHistory}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis yAxisId="left" label={{ value: '速度 (m/s)', angle: -90, position: 'insideLeft' }} />
                        <YAxis yAxisId="right" orientation="right" label={{ value: '時間 (秒)', angle: 90, position: 'insideRight' }} />
                        <Tooltip />
                        <Legend />
                        <Line yAxisId="left" type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={2} name="步行速度 (m/s)" dot={{ r: 4 }} />
                        <Line yAxisId="right" type="monotone" dataKey="time" stroke="#8b5cf6" strokeWidth={2} name="完成時間 (秒)" dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-base text-gray-700">
                        <strong>分析：</strong>步態速度從 0.78 m/s 提升至 0.85 m/s，顯示行動能力持續改善。目前速度高於標準值 0.8 m/s，表示功能性活動能力良好。
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3">起立蹲下測試趨勢</h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chairStandHistory}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis label={{ value: '時間 (秒)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="time" fill="#10b981" name="完成時間 (秒)" />
                      </BarChart>
                    </ResponsiveContainer>
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-base text-gray-700">
                        <strong>分析：</strong>5次起立蹲下測試時間從 13.8秒 縮短至 12.3秒，下肢肌力明顯進步。目前成績優於標準值 15秒，顯示下肢功能性力量表現優良。
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3">AI視覺測試指標對比</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {aiVisionComparison.map((item, index) => {
                        return (
                          <div key={index} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium">{item.name}</span>
                              <span className={`px-3 py-1 rounded text-sm ${
                                item.status === "正常" || item.status === "優良" 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-yellow-100 text-yellow-800"
                              }`}>
                                {item.status}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-xs text-gray-500 mb-1">實測值</div>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-2xl font-semibold text-blue-600">{item.value}</span>
                                  <span className="text-sm text-gray-500">{item.unit}</span>
                                </div>
                              </div>
                              <div>
                                <div className="text-xs text-gray-500 mb-1">標準值</div>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-2xl">{item.standard}</span>
                                  <span className="text-sm text-gray-500">{item.unit}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="mb-3">步態曲線分析圖</h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={gaitCycleData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="phase" label={{ value: '步態週期 (%)', position: 'insideBottom', offset: -5 }} />
                        <YAxis label={{ value: '離地高度 (%)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        <Line type="monotone" dataKey="leftLeg" stroke="#3b82f6" strokeWidth={2} name="左腿" dot={false} />
                        <Line type="monotone" dataKey="rightLeg" stroke="#f59e0b" strokeWidth={2} name="右腿" dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                    <div className="mt-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-base text-gray-700">
                        <strong>分析：</strong>步態曲線顯示左右腿擺動協調性良好，步態週期對稱。無明顯拖行或不對稱現象，表示下肢功能平衡。
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h4 className="mb-3">基本步態參數</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {gaitParameters.map((param, index) => (
                        <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">{param.name}</span>
                            <span className={`px-2 py-1 rounded text-xs ${
                              param.status === "正常" || param.status === "優良" 
                                ? "bg-green-100 text-green-800" 
                                : "bg-yellow-100 text-yellow-800"
                            }`}>
                              {param.status}
                            </span>
                          </div>
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-3xl font-semibold">{param.value}</span>
                            <span className="text-sm text-gray-500">{param.unit}</span>
                          </div>
                          <div className="text-xs text-gray-500">
                            標準值: {param.standard} {param.unit}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-base text-gray-700">
                        <strong>解讀：</strong>平均步長 58.5cm 優於標準值，顯示下肢推進力良好。步時 0.52秒 表示步態流暢。跨步頻率 115步/分 屬於正常範圍，整體步態效率佳。
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h4 className="mb-3">步態穩定性分析</h4>
                    <div className="space-y-4">
                      {gaitVariabilityData.map((item, index) => (
                        <div key={index} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-medium">{item.metric}</span>
                            <span className={`px-3 py-1 rounded text-sm ${
                              item.value < item.threshold 
                                ? "bg-green-100 text-green-800" 
                                : "bg-red-100 text-red-800"
                            }`}>
                              {item.value < item.threshold ? "穩定" : "需關注"}
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div>
                              <div className="text-2xl font-semibold">{item.value}{item.unit}</div>
                              <div className="text-xs text-gray-500">閾值: &lt; {item.threshold}{item.unit}</div>
                            </div>
                            <div className="flex-1">
                              <div className="w-full bg-gray-200 rounded-full h-3">
                                <div 
                                  className={`h-3 rounded-full ${
                                    item.value < item.threshold ? "bg-green-500" : "bg-red-500"
                                  }`}
                                  style={{ width: `${Math.min((item.value / item.threshold) * 100, 100)}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-base text-gray-700">
                        <strong>分析：</strong>步長變異性 3.2% 和步時變異性 2.8% 均低於警戒閾值，顯示步態穩定性良好。低變異性表示平衡控制能力佳，跌倒風險較低，這對肌少症預防非常重要。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="export" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileDown className="h-5 w-5" />
                導出報告
              </CardTitle>
              <CardDescription>生成並下載完整的PDF評估報告</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 border-2 border-dashed rounded-lg">
                <div className="flex items-start gap-4">
                  <div className="h-48 w-36 bg-gray-100 rounded shadow-sm flex items-center justify-center flex-shrink-0">
                    <FileDown className="h-12 w-12 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2">肌少症評估報告</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      包含完整的檢測數據、圖表分析、風險評估與改善建議
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>基本資料與生理檔案</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>SARC-F問卷結果</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>生理指標測量數據</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>AI視覺功能測試結果</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>可視化圖表與趨勢分析</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>風險評估與改善建議</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="include-history" defaultChecked className="h-4 w-4" />
                  <Label htmlFor="include-history">包含歷史檢測記錄對比</Label>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="include-images" defaultChecked className="h-4 w-4" />
                  <Label htmlFor="include-images">包含測試影像與動作分析</Label>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="include-recommendations" defaultChecked className="h-4 w-4" />
                  <Label htmlFor="include-recommendations">包含詳細運動與營養建議</Label>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1">
                  <FileDown className="h-4 w-4 mr-2" />
                  生成PDF報告
                </Button>
                <Button variant="outline">
                  預覽報告
                </Button>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm mb-2">最近生成的報告</p>
                <div className="space-y-2">
                  {[
                    { date: "2026-02-05", name: "完整評估報告_張小明_20260205.pdf" },
                    { date: "2026-01-20", name: "快速檢測報告_張小明_20260120.pdf" },
                    { date: "2026-01-05", name: "完整評估報告_張小明_20260105.pdf" }
                  ].map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white border rounded hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <FileDown className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm">{report.name}</p>
                          <p className="text-xs text-gray-500">{report.date}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">下載</Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
