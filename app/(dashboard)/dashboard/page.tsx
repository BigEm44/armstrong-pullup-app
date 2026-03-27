import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, TrendingUp, Calendar, Zap } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* 1. Header Section */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight">Command Center</h1>
        <p className="text-muted-foreground">
          Welcome back, Major. Ready for your session?
        </p>
      </section>

      {/* 2. Primary Call to Action */}
      <section>
        <Link href="/workout">
          <Button
            size="lg"
            className="w-full h-24 text-xl font-bold shadow-xl shadow-primary/20 gap-3 group"
          >
            <Play className="h-8 w-8 fill-current group-hover:scale-110 transition-transform" />
            START WORKOUT
          </Button>
        </Link>
      </section>

      {/* 3. Stats Grid */}
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Weekly Sessions"
          value="4"
          icon={Calendar}
          description="+1 from last week"
        />
        <StatCard
          title="Current Streak"
          value="12 Days"
          icon={Zap}
          description="Don't break the chain!"
        />
        <StatCard
          title="Total Volume"
          value="42,500 kg"
          icon={TrendingUp}
          description="Top 5% this month"
        />
      </section>

      {/* 4. Recent Activity Placeholder */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Logs</h2>
        <Card className="p-6 border-dashed bg-transparent flex flex-col items-center justify-center text-muted-foreground">
          <p>No recent workouts found.</p>
          <Button variant="link">View full history</Button>
        </Card>
      </section>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, description }: any) {
  return (
    <Card className="p-6 space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </Card>
  );
}
