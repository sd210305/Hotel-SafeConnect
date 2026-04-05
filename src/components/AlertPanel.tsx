import { EmergencyAlert } from '@/lib/types';
import { AlertTriangle, Flame, Activity, Droplets, ShieldAlert, Heart, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AlertPanelProps {
  alerts: EmergencyAlert[];
  onAcknowledge: (id: string) => void;
}

const typeIcons = {
  fire: Flame,
  earthquake: Activity,
  flood: Droplets,
  security: ShieldAlert,
  medical: Heart,
  evacuation: Users,
};

const severityConfig = {
  low: 'border-info/30 bg-info/5',
  medium: 'border-warning/30 bg-warning/5',
  high: 'border-emergency/30 bg-emergency/5',
  critical: 'border-emergency/50 bg-emergency/10 pulse-emergency',
};

const AlertPanel = ({ alerts, onAcknowledge }: AlertPanelProps) => {
  return (
    <div className="rounded-lg border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <AlertTriangle className="h-4 w-4 text-emergency" />
        <h2 className="font-mono font-bold text-sm tracking-wide">ACTIVE ALERTS</h2>
        <span className="ml-auto text-xs font-mono text-muted-foreground">
          {alerts.length} ALERT{alerts.length !== 1 ? 'S' : ''}
        </span>
      </div>

      <div className="p-3 space-y-3 max-h-[400px] overflow-y-auto">
        <AnimatePresence>
          {alerts.map((alert) => {
            const Icon = typeIcons[alert.type];
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={cn("rounded-md border p-3", severityConfig[alert.severity])}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "rounded-md p-2",
                    alert.severity === 'critical' ? "bg-emergency/20" : "bg-warning/20"
                  )}>
                    <Icon className={cn(
                      "h-5 w-5",
                      alert.severity === 'critical' ? "text-emergency" : "text-warning"
                    )} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-bold text-xs uppercase text-card-foreground">
                        {alert.type}
                      </span>
                      <span className={cn(
                        "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded",
                        alert.severity === 'critical' ? "bg-emergency/20 text-emergency" : "bg-warning/20 text-warning"
                      )}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-mono ml-auto">
                        {alert.timestamp}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-card-foreground mb-1">{alert.hotelName}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{alert.message}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 text-[10px] font-mono text-emergency">
                        <Users className="h-3 w-3" />
                        <span>{alert.peopleAffected} AFFECTED</span>
                      </div>
                      {!alert.acknowledged && (
                        <button
                          onClick={() => onAcknowledge(alert.id)}
                          className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors"
                        >
                          ACKNOWLEDGE
                        </button>
                      )}
                      {alert.acknowledged && (
                        <span className="text-[10px] font-mono text-safe">✓ ACKNOWLEDGED</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AlertPanel;
