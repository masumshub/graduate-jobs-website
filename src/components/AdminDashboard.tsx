import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Building, Briefcase, GraduationCap, Activity, Calendar, Search, Settings } from 'lucide-react';
import ContentManager from './ContentManager';
const AdminDashboard: React.FC = () => {
  const [dateRange, setDateRange] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');

  const stats = [
    { icon: Users, title: 'Total Candidates', value: '12,543', change: '+12%' },
    { icon: Building, title: 'Active Employers', value: '487', change: '+8%' },
    { icon: Briefcase, title: 'Jobs by Employers', value: '1,234', change: '+15%' },
    { icon: Briefcase, title: 'Active Jobs', value: '892', change: '+5%' },
    { icon: GraduationCap, title: 'University Partners', value: '52', change: '+3%' }
  ];

  const recentActivity = [
    { type: 'application', user: 'Sarah M.', action: 'applied to Software Engineer at TechCorp', time: '2 hours ago' },
    { type: 'job', user: 'FinanceInc', action: 'posted new Graduate Analyst position', time: '4 hours ago' },
    { type: 'signup', user: 'John D.', action: 'completed profile verification', time: '6 hours ago' },
    { type: 'match', user: 'System', action: 'generated 15 new candidate matches', time: '8 hours ago' }
  ];

  const filteredActivity = recentActivity.filter(item =>
    item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.action.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage platform settings and monitor activity</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[600px]">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Recent Activity</TabsTrigger>
            <TabsTrigger value="content">Content Management</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">
                        {stat.title}
                      </CardTitle>
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <Icon className="h-4 w-4 text-white" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-green-600 mt-1">
                        {stat.change} from last month
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common administrative tasks</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Button className="h-16 sm:h-20 flex flex-col gap-2 bg-green-500 hover:bg-green-600">
                  <Users className="w-5 sm:w-6 h-5 sm:h-6" />
                  <span className="text-sm sm:text-base">Manage Users</span>
                </Button>
                <Button variant="outline" className="h-16 sm:h-20 flex flex-col gap-2 hover:bg-green-50">
                  <Briefcase className="w-5 sm:w-6 h-5 sm:h-6" />
                  <span className="text-sm sm:text-base">Review Jobs</span>
                </Button>
                <Button variant="outline" className="h-16 sm:h-20 flex flex-col gap-2 hover:bg-green-50">
                  <GraduationCap className="w-5 sm:w-6 h-5 sm:h-6" />
                  <span className="text-sm sm:text-base">University Settings</span>
                </Button>
              </CardContent>
            </Card>

            {/* Platform Health */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Health</CardTitle>
                  <CardDescription>System performance metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Server Uptime</span>
                    <Badge className="bg-green-100 text-green-800">99.9%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">API Response Time</span>
                    <Badge className="bg-green-100 text-green-800">120ms</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Active Sessions</span>
                    <Badge className="bg-blue-100 text-blue-800">2,341</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Growth Metrics</CardTitle>
                  <CardDescription>Platform growth indicators</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">New Signups (Today)</span>
                    <Badge className="bg-green-100 text-green-800">+47</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Job Applications (Today)</span>
                    <Badge className="bg-blue-100 text-blue-800">+123</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Matches Generated</span>
                    <Badge className="bg-purple-100 text-purple-800">+89</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            {/* Activity Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Activity className="w-4 h-4 text-white" />
                  </div>
                  Recent Activity
                </CardTitle>
                <CardDescription>Monitor platform activity and user actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search activity..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Button
                      variant={dateRange === 'today' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setDateRange('today')}
                      className={dateRange === 'today' ? 'bg-green-500 hover:bg-green-600' : ''}
                    >
                      Today
                    </Button>
                    <Button
                      variant={dateRange === 'week' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setDateRange('week')}
                      className={dateRange === 'week' ? 'bg-green-500 hover:bg-green-600' : ''}
                    >
                      This Week
                    </Button>
                    <Button
                      variant={dateRange === 'month' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setDateRange('month')}
                      className={dateRange === 'month' ? 'bg-green-500 hover:bg-green-600' : ''}
                    >
                      This Month
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredActivity.map((activity, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium">{activity.user}</span>
                          <Badge variant="secondary" className="text-xs">
                            {activity.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1 break-words">{activity.action}</p>
                      </div>
                      <div className="text-sm text-gray-400 flex items-center gap-1 flex-shrink-0">
                        <Calendar className="w-3 h-3" />
                        <span className="hidden sm:inline">{activity.time}</span>
                        <span className="sm:hidden">{activity.time.split(' ')[0]}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content">
            <ContentManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;