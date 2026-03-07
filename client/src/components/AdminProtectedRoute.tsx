import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { getLockoutInfo, incrementFailedAttempts, resetFailedAttempts, getLockoutDuration } from "@/lib/auth-rate-limit";
import { useToast } from "@/hooks/use-toast";

interface AdminProtectedRouteProps {
  children: React.ReactNode;
} 

export function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [lockoutInfo, setLockoutInfo] = useState(getLockoutInfo());
  const [countdown, setCountdown] = useState(lockoutInfo.remainingTime);

  useEffect(() => {
    // Always show password dialog when component mounts
    setIsOpen(true);
    setPassword("");
    
    // Check lockout status
    const info = getLockoutInfo();
    setLockoutInfo(info);
    setCountdown(info.remainingTime);
  }, []);

  // Countdown timer for lockout
  useEffect(() => {
    if (lockoutInfo.isLocked && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [lockoutInfo.isLocked, countdown]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if locked out
    const info = getLockoutInfo();
    if (info.isLocked) {
      const duration = getLockoutDuration(info.attemptCount);
      toast({
        title: `Admin access locked for ${duration} minute${duration > 1 ? "s" : ""}`,
        description: `Please try again in ${formatTime(info.remainingTime)}`,
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate validation delay
    setTimeout(() => {
      // Get password from localStorage or use default
      const storedPassword = localStorage.getItem("admin_password") || "akefx1717";
      if (password === storedPassword) {
        // Success - clear attempts and close dialog
        resetFailedAttempts();
        setIsOpen(false);
        toast({ title: "Admin access granted" });
      } else {
        // Failed attempt
        incrementFailedAttempts();
        const updatedInfo = getLockoutInfo();
        setLockoutInfo(updatedInfo);
        setCountdown(updatedInfo.remainingTime);

        if (updatedInfo.isLocked) {
          const duration = getLockoutDuration(updatedInfo.attemptCount);
          toast({
            title: `Access locked for ${duration} minute${duration > 1 ? "s" : ""}`,
            description: `You have made ${updatedInfo.attemptCount} failed attempt${updatedInfo.attemptCount > 1 ? "s" : ""}. Try again in ${formatTime(updatedInfo.remainingTime)}`,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Invalid password",
            description: `Attempt ${updatedInfo.attemptCount} of 3. Next failed attempt will lock access.`,
            variant: "destructive",
          });
        }
        setPassword("");
      }
      setIsLoading(false);
    }, 300);
  };

  const handleOpenChange = (open: boolean) => {
    // Prevent closing dialog without auth
    if (!open) {
      return;
    }
    setIsOpen(open);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-sm" onPointerDownOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle>Admin Panel Access</DialogTitle>
          </DialogHeader>

          {lockoutInfo.isLocked ? (
            <div className="space-y-4">
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-destructive">Access Locked</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Too many failed attempts. Please try again in:
                  </p>
                  <p className="text-2xl font-bold text-destructive mt-2 font-mono">
                    {formatTime(countdown)}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setLocation("/")}
              >
                Back to Home
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Admin Password</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {lockoutInfo.attemptCount > 0 && !lockoutInfo.isLocked && (
                <p className="text-xs text-muted-foreground">
                  Failed attempts: {lockoutInfo.attemptCount} of 3
                </p>
              )}
              <Button
                type="submit"
                disabled={isLoading || !password}
                className="w-full"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Enter Admin Panel"
                )}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {isOpen && !lockoutInfo.isLocked ? null : !isOpen ? children : null}
    </>
  );
}
