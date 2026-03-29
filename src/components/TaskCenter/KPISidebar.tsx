import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Calendar, Users, Bot, FileText } from "lucide-react";
import { KPI } from "./types";

const kpis: KPI[] = [
  { label: "Active Workflows", value: 24, trend: "up" },
  { label: "Task Completion", value: "87%", trend: "up" },
  { label: "Overdue Tasks", value: 3, trend: "down" },
  { label: "This Week", value: "156 completed", trend: "stable" }
];

export const KPISidebar = () => {
  return (
    <div className="w-80 bg-surface-1 border-r border-border p-6">
      <div className="space-y-6">
        {/* KPIs Section */}
        <div>
          <h2 className="font-semibold mb-4">Overview</h2>
          <div className="space-y-3">
            {kpis.map((kpi, index) => (
              <Card key={index} className="bg-background">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{kpi.label}</p>
                      <p className="text-lg font-semibold">{kpi.value}</p>
                    </div>
                    {kpi.trend && (
                      <div className={`flex items-center ${
                        kpi.trend === 'up' ? 'text-success' : 
                        kpi.trend === 'down' ? 'text-destructive' : 
                        'text-muted-foreground'
                      }`}>
                        {kpi.trend === 'up' && <TrendingUp className="h-4 w-4" />}
                        {kpi.trend === 'down' && <TrendingDown className="h-4 w-4" />}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Bot className="h-4 w-4 mr-2" />
              Launch ViDA Agent
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Meeting
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Recent Documents
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Users className="h-4 w-4 mr-2" />
              Team Dashboard
            </Button>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="text-sm">
              <p className="font-medium">Smith Family Onboarding</p>
              <p className="text-muted-foreground text-xs">Moved to "Set Up Portal Access"</p>
              <p className="text-muted-foreground text-xs">2 hours ago</p>
            </div>
            <div className="text-sm">
              <p className="font-medium">Compliance Audit</p>
              <p className="text-muted-foreground text-xs">3 new findings documented</p>
              <p className="text-muted-foreground text-xs">4 hours ago</p>
            </div>
            <div className="text-sm">
              <p className="font-medium">Johnson LLC</p>
              <p className="text-muted-foreground text-xs">Meeting preparation completed</p>
              <p className="text-muted-foreground text-xs">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};