import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, CheckCircle, Target } from "lucide-react";
import { PerformanceChart } from "@/components/performance-chart";
import { performanceData, stats } from "@/lib/data";
import { Separator } from "@/components/ui/separator";
import { readSession } from "@/lib/auth/session";

export default async function DashboardPage() {
  const session = await readSession();
  if (!session) {
    redirect('/login');
  }
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Welcome back, Student!</h1>
        <p className="text-muted-foreground">Here's a summary of your progress. Keep up the great work!</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        {stats.map((stat, index) => {
          const Icon = {
            "Courses Completed": CheckCircle,
            "Tests Taken": BarChart,
            "Average Score": Target,
          }[stat.title] || CheckCircle;

          return (
            <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Separator className="my-8"/>

      <div>
        <h2 className="font-headline text-2xl font-bold mb-4">Performance Over Time</h2>
        <Card className="shadow-sm">
          <CardContent className="p-2 sm:p-6">
            <PerformanceChart data={performanceData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
