"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Zap, CheckCircle2 } from "lucide-react";

export function MorningPushups() {
  const [sets, setSets] = useState(["", "", ""]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    console.log("Pushups sets:", sets);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Card className="p-4 border-primary/50 bg-primary/5">
        <div className="flex items-center gap-3 text-primary">
          <CheckCircle2 className="h-5 w-5" />
          <p className="font-semibold">Morning push-ups reported!</p>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Wait at least 4 hours before hitting the pull-up bar.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6 space-y-4 border-l-4 border-l-orange-500">
      <div className="flex items-center gap-2">
        <Zap className="h-5 w-5 text-orange-500 fill-orange-500" />
        <h2 className="font-bold">Morning Mission: 3 Max Sets of Push-ups</h2>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {sets.map((val, i) => (
          <div key={i} className="space-y-1">
            <span className="text-[10px] uppercase text-muted-foreground">
              Set {i + 1}
            </span>
            <Input
              type="number"
              placeholder="0"
              value={val}
              onChange={(e) => {
                const newSets = [...sets];
                newSets[i] = e.target.value;
                setSets(newSets);
              }}
              className="text-center font-bold"
            />
          </div>
        ))}
      </div>

      <Button
        onClick={handleSubmit}
        className="w-full bg-orange-500 hover:bg-orange-600"
      >
        REPORT PUSH-UPS
      </Button>
    </Card>
  );
}
