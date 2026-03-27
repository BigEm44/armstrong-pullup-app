import { MorningPushups } from "@/components/web/dashboard/MorningPushups";

export default function WorkoutPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Active Session
        </h1>
        <p className="text-muted-foreground uppercase tracking-widest text-sm">
          Focus on your form, Major.
        </p>
      </div>

      <MorningPushups />
    </div>
  );
}
