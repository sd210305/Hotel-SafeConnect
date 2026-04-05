import { Shield, Radio, Wifi } from 'lucide-react';
import { motion } from 'framer-motion';

interface NetworkHeaderProps {
  totalHotels: number;
  activeAlerts: number;
  networkStatus: 'online' | 'degraded' | 'offline';
}

const NetworkHeader = ({ totalHotels, activeAlerts, networkStatus }: NetworkHeaderProps) => {
  return (
    <header className="border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold tracking-tight font-mono">Hotel SafeConnect</h1>
              <p className="text-xs text-muted-foreground tracking-widest uppercase">
                Emergency Mesh Network
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm font-mono">
            <Wifi className="h-4 w-4 text-safe" />
            <span className="text-muted-foreground">NODES:</span>
            <span className="text-foreground">{totalHotels}</span>
          </div>

          {activeAlerts > 0 && (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex items-center gap-2 rounded-md bg-emergency/10 border border-emergency/30 px-3 py-1.5"
            >
              <Radio className="h-4 w-4 text-emergency" />
              <span className="text-sm font-mono text-emergency font-semibold">
                {activeAlerts} ACTIVE ALERT{activeAlerts > 1 ? 'S' : ''}
              </span>
            </motion.div>
          )}

          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-safe animate-pulse" />
            <span className="text-xs font-mono text-muted-foreground uppercase">
              {networkStatus}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NetworkHeader;
